import { PageHeader } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Basic clinic management",
    features: [
      { name: "Up to 50 patients", included: true },
      { name: "Basic appointments", included: true },
      { name: "AI Diagnosis", included: false },
      { name: "Analytics Dashboard", included: false },
      { name: "Unlimited patients", included: false },
      { name: "Priority support", included: false },
    ],
    current: true,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "Everything you need to scale",
    features: [
      { name: "Unlimited patients", included: true },
      { name: "Advanced appointments", included: true },
      { name: "AI Diagnosis", included: true },
      { name: "Analytics Dashboard", included: true },
      { name: "Prescription PDF Export", included: true },
      { name: "Priority support", included: true },
    ],
    current: false,
  },
];

const Subscription = () => {
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <PageHeader title="Subscription" description="Manage your plan" />

      <div className="mx-auto grid max-w-3xl gap-6 lg:grid-cols-2">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-xl border p-6 ${
              !plan.current ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "bg-card"
            }`}
          >
            <h3 className="text-xl font-bold text-card-foreground">{plan.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
            <div className="mt-4">
              <span className="text-3xl font-bold text-card-foreground">{plan.price}</span>
              <span className="text-muted-foreground">{plan.period}</span>
            </div>
            <ul className="mt-6 space-y-3">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  {f.included ? (
                    <Check className="h-4 w-4 text-success" />
                  ) : (
                    <X className="h-4 w-4 text-muted-foreground/40" />
                  )}
                  <span className={f.included ? "text-card-foreground" : "text-muted-foreground/60"}>{f.name}</span>
                </li>
              ))}
            </ul>
            <Button
              className="mt-6 w-full"
              variant={plan.current ? "outline" : "default"}
              onClick={() =>
                toast({
                  title: plan.current ? "Current Plan" : "Upgrade Initiated",
                  description: plan.current ? "You are already on this plan" : "Redirecting to payment (UI only)",
                })
              }
            >
              {plan.current ? "Current Plan" : "Upgrade to Pro"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subscription;
