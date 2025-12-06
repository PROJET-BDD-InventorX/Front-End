import { SectionCards } from "../section-cards";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function TextInfo({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <SectionCards>
      <Card className="@container/card">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{text}</p>
        </CardContent>
      </Card>
    </SectionCards>
  );
}
