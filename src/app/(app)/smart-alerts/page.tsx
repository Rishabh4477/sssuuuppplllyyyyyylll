import { AlertGeneratorForm } from './alert-generator-form';

export default function SmartAlertsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-2 mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Smart Alerting Tool</h2>
          <p className="text-muted-foreground">
            Leverage AI to identify potential supply chain disruptions. Input real-time data and predictive analytics to generate intelligent alerts with proactive recommendations.
          </p>
        </div>
        <AlertGeneratorForm />
      </div>
    </div>
  );
}
