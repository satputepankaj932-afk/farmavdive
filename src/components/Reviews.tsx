import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, Quote, Send, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
};

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(30);
    if (!error && data) setReviews(data as Review[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    setSubmitting(true);
    const { error } = await supabase
      .from("reviews")
      .insert({ name: name.trim(), comment: comment.trim(), rating });
    setSubmitting(false);
    if (error) {
      toast({ title: "त्रुटी", description: "रिव्ह्यू पाठवता आला नाही. पुन्हा प्रयत्न करा.", variant: "destructive" });
      return;
    }
    toast({ title: "धन्यवाद!", description: "तुमचा अभिप्राय यशस्वीपणे जोडला गेला." });
    setName("");
    setComment("");
    setRating(5);
    load();
  };

  return (
    <section id="reviews" className="py-14 sm:py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-3">
            शेतकऱ्यांचे अभिप्राय
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            तुमचा अनुभव इतर शेतकऱ्यांसोबत शेअर करा
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-10 items-start">
          {/* Submit Form */}
          <Card className="p-5 sm:p-7 shadow-lg border-primary/20">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">तुमचा अभिप्राय द्या</h3>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="text-sm font-medium block mb-1.5">तुमचे नाव</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="उदा. रमेश पाटील"
                  maxLength={80}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">रेटिंग</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      onMouseLeave={() => setHover(0)}
                      className="p-1 transition-transform hover:scale-110"
                      aria-label={`${n} star`}
                    >
                      <Star
                        className={`h-7 w-7 ${
                          n <= (hover || rating)
                            ? "fill-yellow-500 text-yellow-500"
                            : "text-muted-foreground/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">तुमचा अनुभव</label>
                <Textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Sinhfarmadvise चा तुमचा अनुभव लिहा..."
                  maxLength={1000}
                  rows={4}
                  required
                />
              </div>
              <Button type="submit" size="lg" disabled={submitting} className="w-full">
                {submitting ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Send className="mr-2 h-5 w-5" />
                )}
                अभिप्राय पाठवा
              </Button>
            </form>
          </Card>

          {/* Reviews List */}
          <div className="space-y-4 max-h-[640px] overflow-y-auto pr-1">
            {loading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : reviews.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                अजून कोणताही अभिप्राय नाही. पहिले व्हा!
              </Card>
            ) : (
              reviews.map((r) => (
                <Card key={r.id} className="p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold shrink-0">
                      {r.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="font-semibold text-sm sm:text-base">{r.name}</div>
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, k) => (
                            <Star
                              key={k}
                              className={`h-3.5 w-3.5 ${
                                k < r.rating
                                  ? "fill-yellow-500 text-yellow-500"
                                  : "text-muted-foreground/30"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <Quote className="h-4 w-4 text-primary/40 mt-2 mb-1" />
                      <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap break-words">
                        {r.comment}
                      </p>
                      <div className="text-xs text-muted-foreground mt-2">
                        {new Date(r.created_at).toLocaleDateString("mr-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;