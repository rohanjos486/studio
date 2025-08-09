"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { generateMotivationalQuote, type MotivationalQuoteOutput } from '@/ai/flows/generate-motivational-quote';
import { Button } from '@/components/ui/button';
import { Pause, Play } from 'lucide-react';
import MotivationalQuoteCard from '@/components/motivational-quote-card';
import { useToast } from "@/hooks/use-toast"

export default function Home() {
  const [quoteData, setQuoteData] = useState<MotivationalQuoteOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const { toast } = useToast();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQuote = useCallback(async () => {
    if (!isLoading) setIsLoading(true);
    try {
      const data = await generateMotivationalQuote({ seed: Math.random() });
      setQuoteData(data);
    } catch (err) {
      console.error(err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate a new quote. Please try again later.",
      })
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, toast]);

  useEffect(() => {
    fetchQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Initial fetch only

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(fetchQuote, 10000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, fetchQuote]);

  const togglePause = () => {
    setIsPaused(prev => !prev);
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-4xl sm:text-5xl font-headline font-bold text-primary mb-4">
          MotivateNow
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Your daily dose of inspiration, updated every 10 seconds.
        </p>
        
        <MotivationalQuoteCard 
          quoteData={quoteData}
          isLoading={isLoading}
          key={quoteData?.quote} 
        />
        
        <div className="mt-8">
          <Button onClick={togglePause} variant="outline" size="lg" className="bg-background/50 text-foreground shadow-md hover:bg-accent hover:text-accent-foreground backdrop-blur-sm transition-all duration-300">
            {isPaused ? <Play className="mr-2 h-5 w-5" /> : <Pause className="mr-2 h-5 w-5" />}
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
        </div>
      </div>
    </main>
  );
}
