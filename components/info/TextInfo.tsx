import { SectionCards } from "../section-cards";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "../ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function TextInfo({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    // <SectionCards>
    //   <Card className="@container/card">
    //     <Accordion type="single" collapsible className="w-full">
    //       <AccordionItem value="item-1">
    //         <CardHeader>
    //           <AccordionTrigger>
    //             <CardTitle>{title}</CardTitle>
    //           </AccordionTrigger>
    //         </CardHeader>
    //         <AccordionContent>
    //           <CardContent>
    //             <p className="text-muted-foreground">{text}</p>
    //           </CardContent>
    //         </AccordionContent>
    //       </AccordionItem>
    //     </Accordion>
    //   </Card>
    // </SectionCards>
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
