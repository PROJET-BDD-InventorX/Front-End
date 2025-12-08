import { SectionCards } from "../section-cards";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";

export default function TextInfo({
  title,
  text,
  linkToHref,
  linkToText,
}: {
  title: string;
  text: string;
  linkToHref?: string;
  linkToText?: string;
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
        </CardContent>
      </Card>
    </SectionCards>
  );
}
