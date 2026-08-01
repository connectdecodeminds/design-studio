import { Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

export function FloatingContact() {
    const { t } = useTranslation();
    const location = useLocation();

    if (location.pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
            {/* Email Button */}
            <a
                href="mailto:connectdecodeminds@gmail.com"
                className="w-12 h-12 md:w-14 md:h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl group relative"
                aria-label="Email Us"
            >
                <Mail className="w-5 h-5 md:w-6 md:h-6" />
                <span className="absolute right-full mr-4 bg-background text-foreground text-xs md:text-sm font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md pointer-events-none border border-border">
                    {t("footer.emailUs", "Email Us")}
                </span>
            </a>

            {/* WhatsApp Button */}
            <a
                href="https://wa.me/919882421008"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl group relative"
                aria-label="WhatsApp Us"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="w-6 h-6 md:w-7 md:h-7"
                    viewBox="0 0 24 24"
                >
                    <path d="M12.031 0C5.385 0 0 5.388 0 12.036c0 2.127.553 4.205 1.602 6.035L.13 23.364l5.426-1.424A11.957 11.957 0 0012.031 24c6.643 0 12.033-5.388 12.033-12.036S18.674 0 12.031 0zm0 21.996c-1.802 0-3.565-.483-5.112-1.401l-.367-.217-3.805 1.002.996-3.708-.238-.378A9.97 9.97 0 011.921 12.036c0-5.541 4.509-10.052 10.11-10.052 5.542 0 10.052 4.51 10.052 10.052s-4.51 10.05-10.052 10.05zm5.539-7.555c-.303-.153-1.796-.888-2.073-.99-.278-.102-.481-.153-.683.153-.203.306-.782.99-.958 1.194-.176.204-.353.23-.656.077-1.37-.62-2.585-1.455-3.513-2.42-.725-.75-.95-1.258-1.074-1.503-.125-.245.048-.387.199-.54.152-.152.302-.303.454-.455.152-.153.228-.275.328-.48.101-.203.05-.382-.025-.535-.075-.153-.658-1.584-.932-2.193-.264-.587-.525-.506-.684-.515-.15-.008-.327-.01-.504-.01a.952.952 0 00-.683.332c-.228.254-.885.864-.885 2.11 0 1.246.908 2.454 1.034 2.632.127.178 1.777 2.802 4.4 3.931 1.834.79 2.502.836 3.167.766.666-.07 1.796-.732 2.049-1.442.253-.71.253-1.32.177-1.442-.075-.123-.277-.199-.58-.352z" />
                </svg>
                <span className="absolute right-full mr-4 bg-background text-foreground text-xs md:text-sm font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md pointer-events-none border border-border">
                    {t("footer.whatsappChat", "WhatsApp Us")}
                </span>
            </a>
        </div>
    );
}
