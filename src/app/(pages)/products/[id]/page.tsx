import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCartIcon, HeartIcon } from "lucide-react";
import { CategoryI } from "@/interfaces/category";
import Star from "@/components/star/star";
import AddToCart from "@/components/AddToCart/AddToCart";

export default async function ProductsDetails({ params }: { params: { id: string } }) {
  const { id } = params;
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  const data = await response.json();
 // console.log(data);
  const product = data.data;

  return (
    <div className="p-8 flex justify-center">
      <Card className="max-w-5xl w-full shadow-lg rounded-2xl border-black">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">{product.title}</CardTitle>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-12">

          <div className="flex flex-col items-center">
            <Image src={product.imageCover} alt={product.title} width={350} height={350}
              className="rounded-xl shadow-md cursor-pointer hover:scale-105 transition object-cover" />


            <div className="flex gap-3 mt-6 flex-wrap justify-center">
              {product.images.map((img: string, index: number) => (
                <Image key={index} src={img} alt={product.category.name} width={80} height={80}
                  className="rounded-md border cursor-pointer hover:scale-110 transition object-cover" />
              ))}
            </div>
          </div>


          <div className="space-y-4 text-base">
            <p className="text-gray-800">
              <span className="font-semibold">Description:</span> {product.description}</p>
            <p>
              <span className="font-semibold">Brand:</span> {product.brand.n}
            </p>
            <p>
              <span className="font-semibold">Category:</span> {product.category.name}
            </p>
            <p>
              <span className="font-semibold">Price:</span>{" "}
              <span className="text-green-600 font-bold text-xl">
                {product.price} EGP
              </span>
            </p>
            <p>
              <span className="font-semibold">Quantity:</span> {product.quantity}
            </p>

            <div className='flex  justify-between'>
              <div className=' flex'>
                <span className="font-semibold">Rating:</span>
                <Star />
                <Star />
                <Star />
                <Star />
                <span className="text-yellow-500 ml-1 mr-1"> {product.ratingsAverage}  </span>
                <p >({product.ratingsQuantity} reviews)</p>

              </div>


            </div>
          </div>
        </CardContent>

      <AddToCart  productId={product.id}/>
      </Card>
    </div>
  );
}