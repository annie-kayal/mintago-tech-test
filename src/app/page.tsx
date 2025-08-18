"use client";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { RetirementPlannerPage } from "@/components/RetirementPlannerPage";
import { RetirementPlannerProvider } from "@/contexts/RetirementPlannerContext/RetirementPlannerContext";

export default function Home() {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
  );

  return (
    <RetirementPlannerProvider>
      <RetirementPlannerPage />
    </RetirementPlannerProvider>
  );
}
