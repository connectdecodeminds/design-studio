import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/**
 * Reusable Breadcrumb navigation component.
 * Renders an accessible <nav aria-label="Breadcrumb"> with schema.org microdata.
 *
 * Usage:
 *   <Breadcrumb items={[
 *     { label: "Home", to: "/" },
 *     { label: "Services", to: "/services" },
 *     { label: "Career Counselling" },  ← last item has no `to` (current page)
 *   ]} />
 */

interface BreadcrumbItem {
    label: string;
    to?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
    className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
    return (
        <nav
            aria-label="Breadcrumb"
            className={`flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap ${className}`}
        >
            <ol
                className="flex items-center gap-1.5 flex-wrap"
                itemScope
                itemType="https://schema.org/BreadcrumbList"
            >
                {items.map((item, idx) => {
                    const isLast = idx === items.length - 1;
                    return (
                        <li
                            key={idx}
                            className="flex items-center gap-1.5"
                            itemProp="itemListElement"
                            itemScope
                            itemType="https://schema.org/ListItem"
                        >
                            {item.to && !isLast ? (
                                <Link
                                    to={item.to}
                                    className="hover:text-primary transition-colors"
                                    itemProp="item"
                                >
                                    <span itemProp="name">{item.label}</span>
                                </Link>
                            ) : (
                                <span
                                    className={isLast ? "text-accent font-medium" : ""}
                                    itemProp="name"
                                    aria-current={isLast ? "page" : undefined}
                                >
                                    {item.label}
                                </span>
                            )}
                            <meta itemProp="position" content={String(idx + 1)} />
                            {!isLast && (
                                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60 shrink-0" />
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
