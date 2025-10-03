import React, { useRef, useState } from "react";
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Label } from "@radix-ui/react-dropdown-menu";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import { Loader2, Upload, X } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";
import useErrorLogout from "@/hooks/use-error-logout";
import axios from "axios";

const predefinedSizes = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "XXXL",
  "Free Size",
  "Semi Stitched",
  "Unstitched",
  "26",
  "28",
  "30",
  "32",
  "34",
  "36",
  "38",
  "40",
  "42"
];

const CreateProducts = () => {
  const [currentColor, setCurrentColor] = useState("#000000");
  const [colors, setColors] = useState([]);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sizes, setSizes] = useState([]); // 👈 sizes state


  const fileInputRef = useRef(null);
  const { handleErrorLogout } = useErrorLogout();

  const addColor = () => {
    if (!colors.includes(currentColor)) {
      setColors([...colors, currentColor]);
    }
  };

  const removeColor = (colorToRemove) => {
    setColors(colors.filter((color) => color !== colorToRemove));
  };

  const removeImage = (indexToRemove) => {
    setImages(images.filter((_, index) => index !== indexToRemove));
  };

  const handleImageUpload = (e) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => ({
        preview: URL.createObjectURL(file),
        file,
      }));
      setImages((prevImages) => [...prevImages, ...newImages].slice(0, 4)); // Limit to 4 images
    }
  };



  // Sizes
  const handleSizeSelect = (size) => {
    if (!sizes.find((s) => s.label === size)) {
      setSizes([...sizes, { label: size, available: true }]);
    }
  };
  const toggleSizeAvailability = (index) => {
    const updated = [...sizes];
    updated[index].available = !updated[index].available;
    setSizes(updated);
  };
  const removeSize = (index) => setSizes(sizes.filter((_, i) => i !== index));

  const onSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const description = e.target.description.value;
    const price = parseFloat(e.target.price.value);
    const stock = parseInt(e.target.stock.value);
    const category = e.target.category.value;
    const originalPrice = parseFloat(e.target.originalPrice.value);
    const discount = parseFloat(e.target.discount.value);
    const ratingCount = parseInt(e.target.ratingCount.value);
    const rating = parseFloat(e.target.rating.value);

    if (
      !name ||
      !description ||
      !price ||
      !stock ||
      !category ||
      images.length === 0 ||
      colors.length === 0
    ) {
      toast.error("Please fill all fields and upload images.");
      return;
    }

    if (
      name.trim() === "" ||
      description.trim() === "" ||
      price <= 0 ||
      stock <= 0 ||
      category.trim() === ""
    ) {
      toast.error("Please fill all fields correctly.");
      return;
    }

    if (images.length < 4) {
      toast.error("Please upload at least 4 images.");
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("category", category);
    formData.append("originalPrice", originalPrice);
    formData.append("discount", discount);
    formData.append("ratingCount", ratingCount);
    formData.append("rating", rating);
    colors.forEach((color) => formData.append("colors", color));
    images.forEach((image) => formData.append("images", image.file));
  sizes.forEach((s, i) => {
    formData.append(`sizes[${i}][label]`, s.label);
    formData.append(`sizes[${i}][available]`, s.available);
  });


    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/create-product`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success(res.data.message);
      e.target.reset();
      setColors([]);
      setImages([]);
      setSizes([]);
    } catch (error) {
      return handleErrorLogout(error, "Failed to add product");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl -z-10 mt-5">
      <CardHeader>
        <CardTitle className="text-3xl">Add New Product</CardTitle>
        <CardDescription>
          Enter the details for the new product you want to add to your
          e-commerce store
        </CardDescription>
      </CardHeader>

      <form action="" onSubmit={onSubmit}>
        <div className="flex flex-col lg:flex-row lg:w-[70vw] mt-10">
          {/* Left Side */}
          <CardContent className="w-full">
            {/* Sizes */}
            {/* Sizes Section */}
            <div className="space-y-2 mt-4">
              <Label>Sizes</Label>
              <div className="grid grid-cols-2 gap-2">
                {predefinedSizes.map((size) => {
                  // ✅ Change/Add here: checkbox checked ko sync karo sizes state ke saath
                  const isSelected = sizes.find((s) => s.label === size);
                  return (
                    <div key={size} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={!!isSelected} // ✅ Ensure sync with sizes state
                        onChange={(e) => {
                          if (e.target.checked) {
                            // ✅ Add new size object if checkbox checked
                            setSizes([
                              ...sizes,
                              { label: size, available: true },
                            ]);
                          } else {
                            // ✅ Remove size from state if unchecked
                            setSizes(sizes.filter((s) => s.label !== size));
                          }
                        }}
                        id={size}
                        className="w-6 h-8 accent-purple-600"
                      />
                      <label htmlFor={size}>{size}</label>
                    </div>
                  );
                })}
              </div>

              {/* Selected Sizes Display with toggle availability */}
              <div className="flex flex-wrap gap-2 mt-2">
                {sizes.map((s, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 px-3 py-1 rounded-md ${
                      s.available ? "bg-green-100" : "bg-red-100"
                    }`}
                  >
                    <span>{s.label}</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        // ✅ Change/Add: toggle availability for this size
                        const updated = [...sizes];
                        updated[i].available = !updated[i].available;
                        setSizes(updated);
                      }}
                    >
                      {s.available ? "Available" : "Not Available"}
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() =>
                        // ✅ Change/Add: remove size from sizes state
                        setSizes(sizes.filter((_, idx) => idx !== i))
                      }
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter Product Name"
                required
              ></Input>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                rows={4}
                id="description"
                name="description"
                placeholder="Enter Product description"
                required
              ></Textarea>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                required
              ></Input>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                placeholder="20"
                min="0"
                required
              ></Input>
            </div>

            <div className="space-y-2">
              <Label htmlFor="original-price">Original Price</Label>
              <Input
                type="number"
                placeholder="Original Price"
                name="originalPrice"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="discount">Discount</Label>
              <Input type="number" placeholder="Discount %" name="discount" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rating-count">Rating Count</Label>
              <Input
                type="number"
                placeholder="Rating Count"
                name="ratingCount"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rating">Rating</Label>
              <Input
                type="number"
                step="0.1"
                placeholder="Rating"
                name="rating"
              />
            </div>
          </CardContent>

          {/* Right Side */}
          <CardContent className="w-full">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select a Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Lehenga">Lehenga</SelectItem>
                  <SelectItem value="Saree">Saree</SelectItem>
                  <SelectItem value="Kurti">Kurti</SelectItem>
                  <SelectItem value="Girl Top">Girl Top</SelectItem>
                  <SelectItem value="Girl T-shirt">Girl T-shirt</SelectItem>
                  <SelectItem value="Gown">Gown</SelectItem>
                  <SelectItem value="BottomWear">BottomWear</SelectItem>
                  <SelectItem value="Boy Shirt">Boy Shirt</SelectItem>
                  <SelectItem value="Boy T-shirt">Boy T-shirt</SelectItem>
                  <SelectItem value="Kurta">Kurta</SelectItem>
                  <SelectItem value="Jeans">Jeans</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="colors">Colors</Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="color"
                  type="color"
                  value={currentColor}
                  onChange={(e) => setCurrentColor(e.target.value)}
                  className="w-12 h-12 p-1 rounded-md"
                />
                <Button type="button" variant="outline" onClick={addColor}>
                  Add Color
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className="flex items-center bg-gray-100 pl-2 pr-1 py-1"
                >
                  <div
                    className="w-4 h-4 rounded-full mr-2"
                    style={{ background: color }}
                  ></div>
                  <span className="text-sm mr-1 dark:text-slate-900">
                    {color}
                  </span>
                  <Button
                    variant="ghost"
                    className="h-6 w-6 p-0 rounded-full  "
                    onClick={() => removeColor(color)}
                  >
                    <X className="h-4 w-4 " />
                    <span className="sr-only">Remove Color</span>
                  </Button>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor="images">Product Images</Label>
              <div className="flex flex-wrap gap-4">
                {images.map((image, index) => (
                  <div className="relative" key={index}>
                    <img
                      src={image.preview}
                      alt={`Product Image ${index + 1}`}
                      width={100}
                      height={100}
                      className="rounded-md object-cover"
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                      onClick={() => removeImage(index)}
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Remove image</span>
                    </Button>
                  </div>
                ))}
                {images.length < 4 && (
                  <Button
                    type="button"
                    onClick={() => fileInputRef?.current?.click()}
                    className="w-[100px] h-[100px]"
                    variant="outline"
                  >
                    <Upload className="h-6 w-6" />
                    <span className="sr-only">Upload Image</span>
                  </Button>
                )}{" "}
              </div>
              <Input
                type="file"
                id="images"
                name="images"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
                ref={fileInputRef}
              />
              <p className="text-sm text-muted-foreground mt-2">
                Upload up to 4 images. Supported FORMATS : JPG, PNG, GIF
              </p>
            </div>
          </CardContent>
        </div>
        <CardFooter className="pt-4 mb-8">
          <Button type="submit" className="w-full " disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animated-spin" />}
            {isLoading ? "Adding Product..." : "Add Product"}
          </Button>
        </CardFooter>
      </form>
    </div>
  );
};

export default CreateProducts;
