
import jsPDF from 'jspdf';
import { HCAFScoreResults } from '@/data/hcaf2030Questions';

interface HCAFReportProps {
    scores: HCAFScoreResults;
    studentName: string;
    date: string;
    studentAge: string;
    educationLevel: string;
}

export function generateHCAFReport(data: HCAFReportProps) {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const primaryColor = [34, 197, 94]; // Green-500 equivalent usually, or user branding
    // User requested "Green" pages for P1, P3. 
    // Let's stick to a clean professional styling.

    let y = 0;

    const centerText = (text: string, yPos: number, size: number = 12, bold: boolean = false, color: number[] = [0, 0, 0]) => {
        pdf.setFontSize(size);
        pdf.setFont('helvetica', bold ? 'bold' : 'normal');
        pdf.setTextColor(color[0], color[1], color[2]);
        const w = pdf.getTextWidth(text);
        pdf.text(text, (pageWidth - w) / 2, yPos);
    };

    const addHeader = (title: string, subtitle?: string) => {
        pdf.setFillColor(240, 253, 244); // Light green bg
        pdf.rect(0, 0, pageWidth, 40, 'F');
        centerText("HCAF-2030 CAREER BLUEPRINT", 15, 14, true, [22, 101, 52]);
        if (subtitle) centerText(subtitle, 25, 18, true, [0, 0, 0]);
        y = 50;
    };

    // --- PAGE 1: THE MIRROR ---
    addHeader(`REPORT FOR: ${data.studentName.toUpperCase()}`, "The Mirror (Your Psychometric DNA)");

    // Verdict Box
    pdf.setDrawColor(22, 101, 52);
    pdf.setLineWidth(0.5);
    pdf.roundedRect(15, y, pageWidth - 30, 35, 3, 3);

    pdf.setFontSize(11);
    pdf.setTextColor(0, 0, 0);
    const top3 = data.scores.topInterests.join('-');
    const pressureLevel = data.scores.friction.ParentalPressure > 70 ? "High Compliance Pressure" : "Low Compliance Pressure";

    const verdictText = `VERDICT: You are a "${top3} Type" currently operating under ${pressureLevel}. Your natural engine runs on your top interests, but you may be forcing yourself into a box if you ignore your Personality factors.`;
    const splitVerdict = pdf.splitTextToSize(verdictText, pageWidth - 40);
    pdf.text(splitVerdict, 20, y + 10);

    y += 45;

    // 1.1 Personality Table
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text("1.1 Your Operating System (Personality)", 15, y);
    y += 10;

    const pKeys = ["Openness", "Conscientiousness", "Extraversion", "Agreeableness", "Neuroticism"];
    // Simple table header
    pdf.setFillColor(245, 245, 245);
    pdf.rect(15, y, pageWidth - 30, 10, 'F');
    pdf.setFontSize(10);
    pdf.text("Dimension", 20, y + 6);
    pdf.text("Score", 80, y + 6);
    pdf.text("Insight", 110, y + 6);
    y += 10;

    pKeys.forEach((k) => {
        const val = data.scores.personality[k] || 0;
        const level = val > 70 ? "High" : val < 30 ? "Low" : "Moderate";
        let insight = "";

        // Dynamic Insights (Simplified for generated report)
        if (k === "Openness" && level === "High") insight = "The Visionary: Craves novelty and complex ideas.";
        else if (k === "Openness" && level === "Low") insight = "Note: Prefers practical, concrete tasks.";
        else if (k === "Conscientiousness" && level === "High") insight = "The Marathoner: Disciplined and goal-oriented.";
        else if (k === "Conscientiousness" && level === "Low") insight = "The Sprinter: Works in bursts, dislikes routine.";
        else if (k === "Extraversion" && level === "High") insight = "Energized by social interaction and leadership.";
        else if (k === "Extraversion" && level === "Low") insight = "The Deep Worker: Recharges in solitude.";
        else if (k === "Agreeableness" && level === "High") insight = "The Diplomat: Values harmony.";
        else if (k === "Agreeableness" && level === "Low") insight = "The Challenger: Focuses on facts over feelings.";
        else if (k === "Neuroticism" && level === "High") insight = "Passionate Reactor: Needs psychological safety.";
        else if (k === "Neuroticism" && level === "Low") insight = "Steady Anchor: Calm under pressure.";
        else insight = "Balanced traits.";

        pdf.setFont('helvetica', 'bold');
        pdf.text(k, 20, y + 6);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`${Math.round(val)}% (${level})`, 80, y + 6);
        pdf.text(insight, 110, y + 6); // Might need splitting if too long

        pdf.line(15, y + 12, pageWidth - 15, y + 12);
        y += 12;
    });

    y += 10;

    // 1.2 RIASEC
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text("1.2 Market Drivers (Top 3 Interests)", 15, y);
    y += 10;

    data.scores.topInterests.forEach((code, i) => {
        const fullNames: Record<string, string> = {
            R: "Realistic (The Technologist)", I: "Investigative (The Analyst)", A: "Artistic (Experience Designer)",
            S: "Social (Talent Developer)", E: "Enterprising (Product Owner)", C: "Conventional (System Architect)"
        };
        pdf.setFontSize(12);
        pdf.text(`${i + 1}. ${fullNames[code]}`, 20, y);
        y += 8;
    });

    // --- PAGE 2: REALITY CHECK ---
    pdf.addPage();
    addHeader(`REPORT FOR: ${data.studentName.toUpperCase()}`, "The Reality Check (Barriers & Friction)");

    y = 50;

    // Conflict Thermometer
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text("2.1 Conflict Thermometer", 15, y);
    y += 10;

    const interestScore = Math.max(...Object.values(data.scores.interest)); // Top interest score normalized
    const parentScore = data.scores.friction.ParentalPressure;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Your Interest Intensity: ${Math.round(interestScore)}%`, 20, y);
    pdf.text(`Parental Pressure Index: ${Math.round(parentScore)}%`, 20, y + 8);

    y += 15;
    if (data.scores.conflictDetected) {
        pdf.setTextColor(220, 38, 38); // Red
        pdf.setFont('helvetica', 'bold');
        pdf.text("⚠️ CRITICAL CONFLICT DETECTED", 20, y);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(0, 0, 0);
        y += 8;
        const conflictMsg = "You are living a 'Double Life'. Studying for stability to please parents, but dreaming of creativity/tech. This gap is a primary stressor.";
        pdf.text(pdf.splitTextToSize(conflictMsg, pageWidth - 40), 20, y);
        y += 15;
    } else {
        pdf.setTextColor(22, 163, 74); // Green
        pdf.text("✅ No Major Identity Conflict Detected.", 20, y);
        pdf.setTextColor(0, 0, 0);
        y += 15;
    }

    // Employability
    y += 10;
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text("2.2 Employability Engine", 15, y);
    y += 10;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Grit Score: ${Math.round(data.scores.friction.Grit)}%`, 20, y);
    pdf.text(`Analysis: You are a "${data.scores.employabilityType}".`, 20, y + 8);
    y += 15;

    const fomoScore = data.scores.friction.FOMO;
    pdf.text(`FOMO Score: ${Math.round(fomoScore)}%`, 20, y);
    y += 8;
    if (fomoScore > 65) {
        pdf.text("Diagnosis: High FOMO. Stop scrolling, start building depth in ONE skill.", 20, y);
    } else {
        pdf.text("Diagnosis: Healthy focus. You are not easily distracted by hype.", 20, y);
    }

    // --- PAGE 3: PATHWAYS ---
    pdf.addPage();
    addHeader(`REPORT FOR: ${data.studentName.toUpperCase()}`, "Future-Proof Pathways (India 2030)");

    y = 50;
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text("Recommended Career Clusters", 15, y);
    y += 10;

    data.scores.careerClusters.forEach((cluster, i) => {
        pdf.setFontSize(14);
        pdf.setTextColor(22, 101, 52);
        pdf.text(`OPTION ${String.fromCharCode(65 + i)}: ${cluster}`, 20, y);
        y += 8;
        pdf.setFontSize(11);
        pdf.setTextColor(60, 60, 60);
        pdf.text("Why? Matches your unique combination of Interests and Market Demand.", 20, y);
        y += 20;
    });

    if (data.scores.careerClusters.length === 0) {
        pdf.text("Based on your mixed profile, generalist roles in Management or Operations suit you well.", 20, y);
    }

    y = pageHeight - 40;
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text("Generated by DecodeMinds Intelligence Engine (HCAF-2030)", 20, y);

    pdf.save(`HCAF_Report_${data.studentName.replace(/\s+/g, '_')}_${data.date}.pdf`);
}
