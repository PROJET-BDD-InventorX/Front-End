import { SectionCards } from "../section-cards";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";

export default function TextInfo({
  title,
  text,
  linkToHref,
  linkToText,
  footer1,
  footer2,
}: {
  title: string;
  text: string;
  linkToHref?: string;
  linkToText?: string;
  footer1?: string;
  footer2?: string;
}) {
  return (
    <SectionCards>
      <Card className="@container/card">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{text}</p>
          {linkToHref && (
            <Link
              href={linkToHref}
              className="text-blue-600 hover:text-blue-800 underline mt-3 inline-block"
            >
              {linkToText || "En savoir plus"}
            </Link>
          )}
          {footer1 && <p className="mt-2 text-muted-foreground">{footer1}</p>}
          {footer2 && <p className="mt-4 text-muted-foreground">{footer2}</p>}
        </CardContent>
      </Card>
    </SectionCards>
  );
}
