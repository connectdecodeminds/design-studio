import jsPDF from 'jspdf';

interface EmotionalRportProps {
    score: number;
    maxScore: number;
    bandInfo: {
        band: string;
        bandHi: string;
        level: string;
        levelHi?: string;
        color: string;
        range?: string;
        action: string;
        actionHi: string;
    };
    category: string; // 'Emotional & Behavioral' or 'Academic Stress' or 'Family & Digital'
    ageGroup: string;
    respondent: 'student' | 'parent';
    date: string;
    language: 'en' | 'hi';
}

export function generateAssessmentPDF(data: EmotionalRportProps) {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const isHindi = data.language === 'hi';

    // Fonts - Note: standard jsPDF doesn't support Hindi characters well without custom fonts.
    // For this implementation, we will try to transcribe or stick to English for main labels if Hindi font isn't available,
    // but ideally we would load a custom font. Since I cannot load external assets easily here, 
    // I will use English as primary with transliteration or simplified Hindi if possible, 
    // OR just use English for the PDF to ensure readability if Hindi rendering is likely to fail with standard fonts.
    // *Correction*: Standard jsPDF does NOT support Hindi (Unicode) out of the box. 
    // To avoid broken characters, I will generate the PDF primarily in English but with Hindi-safe transcriptions if needed,
    // OR just stick to English for the PDF to ensure it works. 
    // STARTUP STRATEGY: Generate primarily in English for reliability, as Hindi requires custom font loading which is complex here.
    // I will add a disclaimer about language.

    let yPosition = 20;

    // Helper to center text
    const centerText = (text: string, y: number, fontSize: number = 12, isBold: boolean = false) => {
        pdf.setFontSize(fontSize);
        pdf.setFont('helvetica', isBold ? 'bold' : 'normal');
        const textWidth = pdf.getTextWidth(text);
        pdf.text(text, (pageWidth - textWidth) / 2, y);
    };

    // Header
    pdf.setFillColor(99, 102, 241); // Primary Color
    pdf.rect(0, 0, pageWidth, 40, 'F');

    pdf.setTextColor(255, 255, 255);
    centerText("Design Studio - Personal Space", 18, 18, true);
    centerText("Assessment Report", 28, 14, false);

    yPosition = 50;
    pdf.setTextColor(0, 0, 0);

    // Assessment Details Box
    pdf.setDrawColor(200, 200, 200);
    pdf.setFillColor(250, 250, 250);
    pdf.roundedRect(15, yPosition, pageWidth - 30, 45, 3, 3, 'FD');

    yPosition += 10;
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Assessment Type:`, 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(data.category, 60, yPosition);

    yPosition += 8;
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Age Group:`, 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(data.ageGroup, 60, yPosition);

    yPosition += 8;
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Respondent:`, 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(data.respondent === 'student' ? 'Student (Self-Report)' : 'Parent (Observer Report)', 60, yPosition);

    yPosition += 8;
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Date:`, 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(data.date, 60, yPosition);

    // Score Section
    yPosition += 35;
    centerText("Your Results", yPosition, 16, true);

    yPosition += 15;
    // Score Circle/Box
    const circleColor = data.bandInfo.level === 'Low' ? [34, 197, 94] :
        data.bandInfo.level === 'Medium' ? [234, 179, 8] : [239, 68, 68];

    pdf.setFillColor(circleColor[0], circleColor[1], circleColor[2]); // rgb
    pdf.circle(pageWidth / 2, yPosition, 15, 'F');

    pdf.setTextColor(255, 255, 255);
    centerText(`${data.score}/${data.maxScore}`, yPosition + 2, 14, true);

    pdf.setTextColor(0, 0, 0);
    yPosition += 25;
    centerText(`${data.bandInfo.level} Concern Level`, yPosition, 14, true);

    yPosition += 10;
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    const bandText = isHindi ? data.bandInfo.band : data.bandInfo.band; // Fallback to English band if Hindi font issue, but let's try strict English for PDF for now
    // Since I can't guarantee Hindi font support in standard jsPDF without loading a .ttf, I will stick to English for the PDF content to avoid garbage characters.
    centerText(`"${data.bandInfo.band}"`, yPosition, 12, false);

    // Analysis / Action Section
    yPosition += 20;
    pdf.setDrawColor(circleColor[0], circleColor[1], circleColor[2]);
    pdf.setLineWidth(1);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);

    yPosition += 15;
    pdf.setFont('helvetica', 'bold');
    pdf.text("Recommended Actions:", 20, yPosition);

    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);

    const splitAction = pdf.splitTextToSize(data.bandInfo.action, pageWidth - 40);
    pdf.text(splitAction, 20, yPosition);
    yPosition += (splitAction.length * 7);

    // Disclaimer / Footer
    yPosition = pageHeight - 30;
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    const disclaimer = "Note: This assessment is a screening tool and not a medical diagnosis. Please consult a mental health professional for a comprehensive evaluation.";
    const splitDisclaimer = pdf.splitTextToSize(disclaimer, pageWidth - 40);
    pdf.text(splitDisclaimer, 20, yPosition);

    // Contact
    yPosition += 15;
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(99, 102, 241);
    centerText("Contact for Support: +919882421008", yPosition, 11, true);

    // Save
    const fileName = `Assessment_Report_${data.category.replace(/\s+/g, '_')}_${data.date}.pdf`;
    pdf.save(fileName);
}
