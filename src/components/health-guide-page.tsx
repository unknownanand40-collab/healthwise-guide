"use client";

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  BrainCircuit,
  HeartPulse,
  Leaf,
  Loader2,
  Salad,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';

import { healthData, healthConditions, type HealthCondition } from '@/lib/health-data';
import { foodSuggestionTool } from '@/ai/flows/food-suggestion-tool';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { GuidanceCard } from './guidance-card';

const formSchema = z.object({
  availableFoods: z.string().min(10, {
    message: 'Please list at least a few food items.',
  }),
});

export default function HealthGuidePage() {
  const [selectedCondition, setSelectedCondition] = React.useState<HealthCondition | null>(null);
  const [aiSuggestion, setAiSuggestion] = React.useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = React.useState(false);
  const { toast } = useToast();
  const guidance = selectedCondition ? healthData[selectedCondition] : null;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      availableFoods: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!selectedCondition) return;
    setIsAiLoading(true);
    setAiSuggestion(null);
    try {
      const result = await foodSuggestionTool({
        condition: selectedCondition,
        availableFoods: values.availableFoods,
      });
      setAiSuggestion(result.suggestions);
    } catch (error) {
      console.error('AI suggestion error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get AI suggestions. Please try again.',
      });
    } finally {
      setIsAiLoading(false);
    }
  }

  const handleConditionChange = (value: string) => {
    setSelectedCondition(value as HealthCondition);
    setAiSuggestion(null);
    form.reset();
  };

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground font-body">
      <header className="py-6">
        <div className="container mx-auto flex items-center justify-center gap-2">
          <Leaf className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">
            HealthWise Guide
          </h1>
        </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto text-center px-4 py-8">
          <h2 className="text-2xl font-semibold mb-2">
            Your Companion for a Healthier Lifestyle
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Select a health concern to receive general, non-medical diet and lifestyle guidance.
            This information is for awareness and educational purposes only.
          </p>
          <div className="max-w-md mx-auto">
            <Select onValueChange={handleConditionChange} value={selectedCondition || ''}>
              <SelectTrigger className="w-full text-base py-6 rounded-lg shadow-sm">
                <SelectValue placeholder="Select a health concern..." />
              </SelectTrigger>
              <SelectContent>
                {healthConditions.map((condition) => (
                  <SelectItem key={condition} value={condition}>
                    {condition}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>

        {selectedCondition && guidance && (
          <section className="container mx-auto px-4 py-8 animate-in fade-in-50 duration-500">
            <h2 className="text-3xl font-bold text-center mb-10 text-foreground font-headline">
              Lifestyle & Diet Guidance for: {selectedCondition}
            </h2>
            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3 space-y-6">
                <GuidanceCard
                  icon={<Salad className="h-6 w-6 text-primary" />}
                  title="What to Eat (General Diet)"
                  items={guidance.whatToEat}
                />
                <GuidanceCard
                  icon={<UtensilsCrossed className="h-6 w-6 text-primary" />}
                  title="Simple Meal Ideas"
                  items={[
                    `Breakfast: ${guidance.mealIdeas.breakfast.join(' / ')}`,
                    `Lunch: ${guidance.mealIdeas.lunch.join(' / ')}`,
                    `Dinner: ${guidance.mealIdeas.dinner.join(' / ')}`,
                  ]}
                />
                <GuidanceCard
                  icon={<HeartPulse className="h-6 w-6 text-primary" />}
                  title="Precautions & Healthy Habits"
                  items={guidance.precautions}
                />
                <GuidanceCard
                  icon={<XCircle className="h-6 w-6 text-destructive" />}
                  title="What to Avoid or Limit"
                  items={guidance.whatToAvoid}
                />
              </div>

              <div className="lg:col-span-2">
                <Card className="sticky top-8 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BrainCircuit className="h-6 w-6 text-primary" />
                      AI Food Suggestion Tool
                    </CardTitle>
                    <CardDescription>
                      List some common Indian foods you have at home, and our AI will suggest what might be suitable.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="availableFoods"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your available foods (comma-separated)</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="e.g., roti, rice, dal, spinach, potato, paneer, yogurt..."
                                  className="resize-none"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" disabled={isAiLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                          {isAiLoading ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Getting suggestions...
                            </>
                          ) : (
                            'Get Suggestions'
                          )}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                  {(isAiLoading || aiSuggestion) && (
                    <CardFooter className="flex flex-col items-start gap-2">
                      <h3 className="font-semibold">AI Suggestions:</h3>
                      {isAiLoading && <p className="text-sm text-muted-foreground">Generating...</p>}
                      {aiSuggestion && (
                         <div className="text-sm text-foreground prose-sm max-w-full" dangerouslySetInnerHTML={{ __html: aiSuggestion.replace(/\n/g, '<br />') }} />
                      )}
                    </CardFooter>
                  )}
                </Card>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-12 py-8 border-t">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p className="font-bold">Important Disclaimer</p>
            <p>
                This information is for general awareness and lifestyle guidance only. It is not medical advice.
                Please consult a qualified doctor or healthcare professional for personal medical concerns.
            </p>
        </div>
      </footer>
    </div>
  );
}
