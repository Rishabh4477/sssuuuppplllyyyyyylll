"use client";

import { useState, useRef } from "react";
import { AlertTriangle, Bot, Loader2 } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { generateSmartAlert, FormState } from "./actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { defaultSmartAlertData } from "@/lib/placeholder-data";
import { Label } from "@/components/ui/label";

const SmartAlertFormSchema = z.object({
  realTimeData: z.string().min(10, { message: "Real-time data must be at least 10 characters." }),
  predictiveAnalytics: z.string().min(10, { message: "Predictive analytics must be at least 10 characters." }),
});

type SmartAlertFormValues = z.infer<typeof SmartAlertFormSchema>;

const riskLevelVariant: { [key in 'High' | 'Medium' | 'Low']: "destructive" | "secondary" | "outline" } = {
  High: "destructive",
  Medium: "secondary",
  Low: "outline",
}

export function AlertGeneratorForm() {
  const [state, setState] = useState<FormState>({ message: "" });
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SmartAlertFormValues>({
    resolver: zodResolver(SmartAlertFormSchema),
    defaultValues: {
      realTimeData: defaultSmartAlertData.realTimeData,
      predictiveAnalytics: defaultSmartAlertData.predictiveAnalytics,
    },
  });

  const onSubmit: SubmitHandler<SmartAlertFormValues> = async (data) => {
    const result = await generateSmartAlert(data);
    setState(result);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="realTimeData">Real-Time Data</Label>
                <Textarea
                  id="realTimeData"
                  {...register("realTimeData")}
                  placeholder="Enter real-time supply chain data..."
                  className="min-h-[150px] text-sm"
                  disabled={isSubmitting}
                />
                {errors.realTimeData && (
                  <p className="text-sm text-destructive">{errors.realTimeData.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="predictiveAnalytics">Predictive Analytics</Label>
                <Textarea
                  id="predictiveAnalytics"
                  {...register("predictiveAnalytics")}
                  placeholder="Enter predictive analytics report..."
                  className="min-h-[150px] text-sm"
                  disabled={isSubmitting}
                />
                {errors.predictiveAnalytics && (
                  <p className="text-sm text-destructive">{errors.predictiveAnalytics.message}</p>
                )}
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Bot className="mr-2 h-4 w-4" />
                    Generate Alert
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {state.data && (
        <Card className="mt-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="text-primary" />
                  Generated Smart Alert
                </CardTitle>
                <CardDescription>
                  AI-powered insights and recommendations.
                </CardDescription>
              </div>
              <Badge variant={riskLevelVariant[state.data.riskLevel]} className="text-base">
                {state.data.riskLevel} Risk
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Alert Summary</h3>
              <p className="text-muted-foreground">{state.data.alertSummary}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Recommendations</h3>
              <p className="text-muted-foreground whitespace-pre-line">{state.data.recommendations}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {state.message && !state.data && (
         <div className="mt-4 text-center text-destructive">{state.message}</div>
      )}
    </div>
  );
}
