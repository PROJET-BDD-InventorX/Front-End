import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const products = [
  {
    name: "Arduino Uno",
    category: "Microcontroleur",
    description: "Carte de développement standard pour projets IoT",
    quantity: 2,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
  },
];

export default function ProductsList() {
  return (
    <ul className="grid grid-cols-4 gap-5">
      {products.map((product, index) => {
        return (
          <li
            key={index}
            className="border-1 border-border rounded flex flex-col gap-5 flex-1 default-card-padding"
          >
            {/* <Image src={} alt="Image of the product" className="" fill/> */}
            <div className="aspect-3/2 w-full max-h-[300px] bg-black/40 rounded"></div>

            <div className="">
              <h2 className="font-semibold text-xl w-full">{product.name}</h2>
              <Badge className="mt-1" variant="outline">
                {product.category}
              </Badge>

              <p className="mt-3 leading-5">{product.description}</p>

              <ul className="mt-2 flex flex-col gap-1">
                <li>
                  <span className="font-medium">Disponibles :</span>{" "}
                  {product.quantity}
                </li>
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
