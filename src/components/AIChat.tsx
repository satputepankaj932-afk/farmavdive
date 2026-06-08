import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Send, Loader2, Bot, User, ImagePlus, X } from "lucide-react";
import { Mic, MicOff } from "lucide-react";
import { useToast } from "./ui/use-toast";
import { useLanguage, LANGUAGES } from "@/contexts/LanguageContext";
import VisualLearning from "./VisualLearning";

interface Message {
  role: "user" | "assistant";
  content: string;
  image?: string; // data URL for user uploads (preview + sent to AI)
}

const AIChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { lang, t } = useLanguage();
  const languageName = LANGUAGES.find((l) => l.code === lang)?.english || "English";

  const langToLocale: Record<string, string> = {
    mr: "mr-IN",
    hi: "hi-IN",
    en: "en-IN",
    ta: "ta-IN",
    te: "te-IN",
    kn: "kn-IN",
    gu: "gu-IN",
    bn: "bn-IN",
    pa: "pa-IN",
    ml: "ml-IN",
  };

  const toggleListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        title: "उपलब्ध नाही",
        description: "तुमचा ब्राउझर व्हॉइस इनपुटला सपोर्ट करत नाही. कृपया Chrome वापरा.",
        variant: "destructive",
      });
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = langToLocale[lang] || "mr-IN";
    recognition.interimResults = true;
    recognition.continuous = false;

    let finalText = "";
    recognition.onresult = (event: any) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += transcript;
        else interim += transcript;
      }
      setInput((prev) => {
        // Replace with finalText + interim, keeping any pre-existing typed text untouched is tricky;
        // simplest: show accumulated speech
        return (finalText + interim).trim();
      });
    };
    recognition.onerror = (e: any) => {
      console.error("Speech recognition error:", e);
      setIsListening(false);
      if (e.error !== "no-speech" && e.error !== "aborted") {
        toast({
          title: "व्हॉइस त्रुटी",
          description: "मायक्रोफोनला परवानगी द्या आणि पुन्हा प्रयत्न करा.",
          variant: "destructive",
        });
      }
    };
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    try {
      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  // Latest user question + assistant answer drives the visual learning panel
  const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant")?.content || "";
  const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content || "";
  const visualQuery = `${lastUser} ${lastAssistant}`.trim();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const streamChat = async (userMessage: string, image?: string | null) => {
    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userMessage, image: image || undefined },
    ];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Transform messages: if a message has an image, send multimodal content array
      const apiMessages = newMessages.map((m) => {
        if (m.image) {
          return {
            role: m.role,
            content: [
              { type: "text", text: m.content || "या फोटोचे विश्लेषण करा." },
              { type: "image_url", image_url: { url: m.image } },
            ],
          };
        }
        return { role: m.role, content: m.content };
      });

      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/farm-assistant`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: apiMessages, language: languageName, languageCode: lang }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || t("chat.errorBody"));
      }

      if (!response.body) throw new Error(t("chat.errorBody"));

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let assistantContent = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantContent += content;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) => 
                    i === prev.length - 1 ? { ...m, content: assistantContent } : m
                  );
                }
                return [...prev, { role: "assistant", content: assistantContent }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }

      setIsLoading(false);
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        title: t("chat.error"),
        description: error instanceof Error ? error.message : t("chat.errorBody"),
        variant: "destructive",
      });
      setIsLoading(false);
      setMessages((prev) => prev.slice(0, -1));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !pendingImage) || isLoading) return;

    const userMessage = input.trim();
    const image = pendingImage;
    setInput("");
    setPendingImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    await streamChat(userMessage, image);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: t("chat.error"), description: "फक्त इमेज फाइल अपलोड करा.", variant: "destructive" });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: t("chat.error"), description: "फाइल ५MB पेक्षा लहान असावी.", variant: "destructive" });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPendingImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <>
    <Card className="w-full max-w-4xl mx-auto shadow-2xl animate-scale-in overflow-hidden">
      <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-primary/10 to-accent/10">
        <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2 leading-tight">
          <Bot className="h-6 w-6 text-primary shrink-0" />
          Farm Assistant AI
        </h2>
        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
          {t("chat.header.subtitle")}
        </p>
      </div>

      <ScrollArea ref={scrollRef} className="h-[420px] sm:h-[500px] p-4 sm:p-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground animate-fade-in">
            <Bot className="h-16 w-16 mb-4 text-primary/50" />
            <p className="text-lg font-medium mb-2">{t("chat.welcome.title")}</p>
            <p className="text-sm max-w-md leading-relaxed">
              {t("chat.welcome.body")}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 animate-slide-in ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] sm:max-w-[80%] rounded-2xl px-3 sm:px-4 py-3 break-words ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="uploaded"
                      className="rounded-lg mb-2 max-h-48 w-auto object-cover"
                    />
                  )}
                  {msg.content && (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  )}
                </div>
                {msg.role === "user" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-secondary" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 justify-start animate-fade-in">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-primary" />
                </div>
                <div className="bg-muted rounded-2xl px-4 py-3">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      <form onSubmit={handleSubmit} className="p-4 sm:p-6 border-t bg-muted/30">
        {pendingImage && (
          <div className="relative inline-block mb-3">
            <img src={pendingImage} alt="preview" className="h-20 w-20 object-cover rounded-lg border" />
            <button
              type="button"
              onClick={() => {
                setPendingImage(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
              className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 shadow"
              aria-label="Remove image"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
        <div className="flex gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            aria-label="Upload image"
          >
            <ImagePlus className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant={isListening ? "default" : "outline"}
            size="icon"
            onClick={toggleListening}
            disabled={isLoading}
            aria-label={isListening ? "रेकॉर्डिंग थांबवा" : "बोलून प्रश्न विचारा"}
            className={isListening ? "animate-pulse" : ""}
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("chat.placeholder")}
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || (!input.trim() && !pendingImage)} size="icon" aria-label={t("chat.send")}>
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </form>
    </Card>
    <div className="w-full max-w-4xl mx-auto mt-6">
      <VisualLearning query={visualQuery} />
    </div>
    </>
  );
};

export default AIChat;
