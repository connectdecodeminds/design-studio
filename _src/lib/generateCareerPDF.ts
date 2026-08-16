import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface StudentInfo {
    studentName: string;
    grade: string;
    parentName: string;
    studentWhatsApp: string;
    parentWhatsApp: string;
}

interface DomainScores {
    domain1: number;
    domain2: number;
    domain3: number;
    domain1Percentage: number;
    domain2Percentage: number;
    domain3Percentage: number;
}

interface CareerSuggestion {
    title: string;
    reason: string;
    next: string;
}

interface BandInfo {
    band: string;
    color: string;
    action: string;
}

export async function generateCareerCounsellingPDF(
    studentInfo: StudentInfo,
    scores: DomainScores,
    domain1Band: BandInfo,
    domain2Band: BandInfo,
    domain3Band: BandInfo,
    careerSuggestions: CareerSuggestion[],
    language: 'en' | 'hi'
) {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    let yPosition = 20;

    // Helper function to add text with word wrap
    const addText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 10) => {
        pdf.setFontSize(fontSize);
        const lines = pdf.splitTextToSize(text, maxWidth);
        pdf.text(lines, x, y);
        return y + (lines.length * fontSize * 0.4);
    };

    // Helper function to draw a colored box
    const drawColorBox = (x: number, y: number, width: number, height: number, color: string) => {
        const colors: { [key: string]: [number, number, number] } = {
            green: [34, 197, 94],
            yellow: [234, 179, 8],
            red: [239, 68, 68],
            primary: [99, 102, 241]
        };
        const rgb = colors[color] || [200, 200, 200];
        pdf.setFillColor(rgb[0], rgb[1], rgb[2]);
        pdf.rect(x, y, width, height, 'F');
    };

    // ===== PAGE 1: HEADER & OVERVIEW =====

    // Logo Placeholder
    pdf.setFillColor(99, 102, 241);
    pdf.circle(20, 20, 8, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(16);
    pdf.text('🎯', 17, 24);

    // Title
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    yPosition = 25;
    pdf.text(
        language === 'hi' ? 'छात्र कल्याण रिपोर्ट' : 'Student Wellness Report',
        35,
        yPosition
    );

    // Date
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(
        `${language === 'hi' ? 'तारीख' : 'Date'}: ${new Date().toLocaleDateString()}`,
        pageWidth - 50,
        20
    );

    // Student Information Box
    yPosition = 40;
    pdf.setFillColor(245, 245, 245);
    pdf.rect(15, yPosition, pageWidth - 30, 35, 'F');

    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    yPosition += 8;
    pdf.text(`${language === 'hi' ? 'छात्र' : 'Student'}: ${studentInfo.studentName}`, 20, yPosition);
    pdf.text(`${language === 'hi' ? 'कक्षा' : 'Class'}: ${studentInfo.grade}`, pageWidth / 2 + 10, yPosition);

    yPosition += 8;
    pdf.text(`${language === 'hi' ? 'अभिभावक' : 'Parent'}: ${studentInfo.parentName}`, 20, yPosition);

    yPosition += 8;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.text(`${language === 'hi' ? 'छात्र व्हाट्सएप' : 'Student WhatsApp'}: ${studentInfo.studentWhatsApp}`, 20, yPosition);
    pdf.text(`${language === 'hi' ? 'अभिभावक व्हाट्सएप' : 'Parent WhatsApp'}: ${studentInfo.parentWhatsApp}`, pageWidth / 2 + 10, yPosition);

    // Overall Profile Section
    yPosition = 85;
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(language === 'hi' ? '📊 समग्र प्रोफ़ाइल' : '📊 Overall Profile', 15, yPosition);

    // Domain 1
    yPosition += 10;
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(language === 'hi' ? 'पढ़ाई की परेशानियाँ:' : 'Study Challenges:', 20, yPosition);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${scores.domain1Percentage}% ${domain1Band.color}`, 90, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(domain1Band.band, 120, yPosition);

    // Progress bar Domain 1
    yPosition += 3;
    const barColor1 = scores.domain1Percentage <= 33 ? 'green' : scores.domain1Percentage <= 66 ? 'yellow' : 'red';
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(20, yPosition, 150, 5);
    drawColorBox(20, yPosition, (scores.domain1Percentage / 100) * 150, 5, barColor1);

    // Domain 2
    yPosition += 12;
    pdf.setFont('helvetica', 'normal');
    pdf.text(language === 'hi' ? 'तनाव और भावनाएँ:' : 'Worry & Feelings:', 20, yPosition);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${scores.domain2Percentage}% ${domain2Band.color}`, 90, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(domain2Band.band, 120, yPosition);

    // Progress bar Domain 2
    yPosition += 3;
    const barColor2 = scores.domain2Percentage <= 33 ? 'green' : scores.domain2Percentage <= 66 ? 'yellow' : 'red';
    pdf.rect(20, yPosition, 150, 5);
    drawColorBox(20, yPosition, (scores.domain2Percentage / 100) * 150, 5, barColor2);

    // Domain 3
    yPosition += 12;
    pdf.setFont('helvetica', 'normal');
    pdf.text(language === 'hi' ? 'जीवन और भविष्य:' : 'Life & Dreams:', 20, yPosition);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${scores.domain3Percentage}% ${domain3Band.color}`, 90, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(domain3Band.band, 120, yPosition);

    // Progress bar Domain 3
    yPosition += 3;
    const barColor3 = scores.domain3Percentage <= 33 ? 'green' : scores.domain3Percentage <= 66 ? 'yellow' : 'red';
    pdf.rect(20, yPosition, 150, 5);
    drawColorBox(20, yPosition, (scores.domain3Percentage / 100) * 150, 5, barColor3);

    // Quick Insights
    yPosition += 15;
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(language === 'hi' ? 'त्वरित जानकारी' : 'Quick Insights', 15, yPosition);

    yPosition += 8;
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');

    // Priority items
    if (scores.domain2Percentage >= 67) {
        pdf.setTextColor(220, 38, 38);
        yPosition = addText(
            `🔴 ${language === 'hi' ? 'प्राथमिकता: उच्च तनाव - विश्राम + दिनचर्या से शुरुआत करें' : 'PRIORITY: High stress - Start with relaxation + routine'}`,
            20, yPosition, pageWidth - 40
        );
    }

    if (scores.domain1Percentage >= 34 && scores.domain1Percentage <= 66) {
        pdf.setTextColor(217, 119, 6);
        yPosition = addText(
            `🟡 ${language === 'hi' ? 'फोकस: मध्यम अध्ययन बाधाएं - दैनिक योजनाकार बनाएं' : 'FOCUS: Moderate study blocks - Build daily planner'}`,
            20, yPosition + 5, pageWidth - 40
        );
    }

    if (scores.domain3Percentage <= 33) {
        pdf.setTextColor(22, 163, 74);
        yPosition = addText(
            `🟢 ${language === 'hi' ? 'अच्छा: स्पष्ट भविष्य जागरूकता' : 'GOOD: Clear future path awareness'}`,
            20, yPosition + 5, pageWidth - 40
        );
    }

    pdf.setTextColor(0, 0, 0);

    // Career Suggestions
    yPosition += 15;
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(language === 'hi' ? '🏆 करियर सुझाव' : '🏆 Career Suggestions', 15, yPosition);

    yPosition += 8;
    careerSuggestions.forEach((suggestion, index) => {
        if (yPosition > pageHeight - 40) {
            pdf.addPage();
            yPosition = 20;
        }

        pdf.setFillColor(240, 240, 255);
        pdf.rect(15, yPosition - 3, pageWidth - 30, 20, 'F');

        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${index + 1}. ${suggestion.title}`, 20, yPosition + 3);

        pdf.setFontSize(9);
        pdf.setFont('helvetica', 'normal');
        yPosition = addText(`${language === 'hi' ? 'क्यों?' : 'Why?'} ${suggestion.reason}`, 20, yPosition + 8, pageWidth - 40, 9);

        pdf.setTextColor(99, 102, 241);
        yPosition = addText(`${language === 'hi' ? 'अगला कदम:' : 'Next Step:'} ${suggestion.next}`, 20, yPosition + 2, pageWidth - 40, 9);
        pdf.setTextColor(0, 0, 0);

        yPosition += 8;
    });

    // ===== PAGE 2: DETAILED RECOMMENDATIONS =====
    pdf.addPage();
    yPosition = 20;

    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text(language === 'hi' ? 'विस्तृत सिफारिशें' : 'Detailed Recommendations', 15, yPosition);

    // Immediate Actions
    yPosition += 12;
    pdf.setFontSize(13);
    pdf.text(language === 'hi' ? '🚨 तुरंत कार्रवाई (इस सप्ताह)' : '🚨 Immediate Actions (This Week)', 15, yPosition);

    yPosition += 8;
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');

    const actions = [];
    if (scores.domain1Percentage >= 34) {
        actions.push(
            language === 'hi'
                ? '• फोन कर्फ्यू: 7-9 PM अध्ययन क्षेत्र (कोई व्हाट्सएप नहीं)'
                : '• Phone curfew: 7-9 PM study zone (no WhatsApp)'
        );
    }
    if (scores.domain3Percentage >= 34) {
        actions.push(
            language === 'hi'
                ? '• करियर चर्चा: 15 मिनट "तुम्हें क्या रोमांचित करता है?" बातचीत'
                : '• Career chat: 15 min "What excites you?" talk'
        );
    }
    if (scores.domain2Percentage >= 34) {
        actions.push(
            language === 'hi'
                ? '• नींद सुधार: सोने से 30 मिनट पहले कोई स्क्रीन नहीं'
                : '• Sleep fix: No screens 30 min before bed'
        );
    }

    actions.forEach(action => {
        yPosition = addText(action, 20, yPosition, pageWidth - 40);
        yPosition += 2;
    });

    // Maharashtra Resources
    yPosition += 10;
    pdf.setFontSize(13);
    pdf.setFont('helvetica', 'bold');
    pdf.text(language === 'hi' ? 'महाराष्ट्र संसाधन' : 'Maharashtra Resources', 15, yPosition);

    yPosition += 8;
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');

    const resources = [
        language === 'hi'
            ? '• मुफ्त धारा परामर्श: जिला करियर कार्यालय'
            : '• Free Stream Counselling: District Career Office',
        language === 'hi'
            ? '• डिप्लोमा कॉलेज: सरकारी पॉलिटेक्निक'
            : '• Diploma Colleges: Government Polytechnic',
        language === 'hi'
            ? '• योग्यता परीक्षण: महाराष्ट्र कौशल विकास पोर्टल'
            : '• Aptitude Test: Maharashtra Skill Development Portal'
    ];

    resources.forEach(resource => {
        yPosition = addText(resource, 20, yPosition, pageWidth - 40);
        yPosition += 2;
    });

    // Career Pathway Map
    yPosition += 10;
    pdf.setFontSize(13);
    pdf.setFont('helvetica', 'bold');
    pdf.text(language === 'hi' ? 'करियर मार्ग मानचित्र' : 'Career Pathway Map', 15, yPosition);

    yPosition += 8;
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');

    const pathways = [
        language === 'hi'
            ? '10वीं पूर्ण → 11वीं धारा → डिप्लोमा/UG → नौकरी'
            : '10th Complete → 11th Stream → Diploma/UG → Job',
        language === 'hi'
            ? 'विज्ञान → MBBS/नर्सिंग → डॉक्टर/नर्स → ₹50k-2L'
            : 'Science → MBBS/Nursing → Doctor/Nurse → ₹50k-2L',
        language === 'hi'
            ? 'वाणिज्य → B.Com/CA → बैंक/लेखा → ₹40k-1.5L'
            : 'Commerce → B.Com/CA → Bank/Accounts → ₹40k-1.5L',
        language === 'hi'
            ? 'IT डिप्लोमा → वेब डिज़ाइन → फ्रीलांस/IT → ₹30k-1L+'
            : 'IT Diploma → Web Design → Freelance/IT → ₹30k-1L+'
    ];

    pathways.forEach(pathway => {
        yPosition = addText(pathway, 20, yPosition, pageWidth - 40, 9);
        yPosition += 3;
    });

    // Footer with contact info
    pdf.setFontSize(8);
    pdf.setTextColor(128, 128, 128);
    pdf.text(
        language === 'hi'
            ? 'यह रिपोर्ट गोपनीय है और केवल परामर्श उद्देश्यों के लिए है।'
            : 'This report is confidential and for counselling purposes only.',
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
    );

    // Save the PDF
    const fileName = `${studentInfo.studentName.replace(/\s+/g, '_')}_Career_Report_${new Date().toISOString().slice(0, 10)}.pdf`;
    pdf.save(fileName);
}
