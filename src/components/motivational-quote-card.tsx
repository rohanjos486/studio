import type { MotivationalQuoteOutput } from '@/ai/flows/generate-motivational-quote';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface MotivationalQuoteCardProps {
  quoteData: MotivationalQuoteOutput | null;
  isLoading: boolean;
}

export default function MotivationalQuoteCard({ quoteData, isLoading }: MotivationalQuoteCardProps) {
  return (
    <Card className="w-full min-h-[20rem] flex flex-col justify-center shadow-lg bg-card/80 backdrop-blur-sm animate-in fade-in duration-1000">
      {isLoading && !quoteData ? (
        <div className="p-6 space-y-6">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-6 w-1/3 ml-auto" />
          <div className="flex flex-wrap gap-2 pt-4">
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-32 rounded-full" />
          </div>
        </div>
      ) : (
        <>
          <CardHeader>
            <blockquote className="text-2xl md:text-3xl font-body italic text-card-foreground relative px-6">
              <span className="absolute left-0 top-0 text-7xl text-primary/20 font-serif">&ldquo;</span>
              {quoteData?.quote}
            </blockquote>
          </CardHeader>
          <CardContent>
            <p className="text-right text-lg text-muted-foreground font-medium">&mdash; {quoteData?.author}</p>
          </CardContent>
          {quoteData?.aspects && quoteData.aspects.length > 0 && (
            <CardFooter>
              <div className="flex flex-wrap gap-2">
                {quoteData.aspects.map((aspect, index) => (
                  <Badge key={index} variant="outline" className="border-accent text-accent-foreground bg-accent/20">
                    {aspect}
                  </Badge>
                ))}
              </div>
            </CardFooter>
          )}
        </>
      )}
    </Card>
  );
}
