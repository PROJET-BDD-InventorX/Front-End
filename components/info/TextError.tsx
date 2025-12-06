import { SectionCards } from "../section-cards";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { AlertCircle } from "lucide-react";

export default function TextError({
  title = "Erreur",
  text,
  error,
}: {
  title?: string;
  text: string;
  error?: string;
}) {
  return (
    <SectionCards>
      <Card className="@container/card border-destructive">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{text}</p>
          {error && (
            <p className="text-muted-foreground mt-5">Erreur : {error}</p>
          )}
        </CardContent>
      </Card>
    </SectionCards>
  );
}
