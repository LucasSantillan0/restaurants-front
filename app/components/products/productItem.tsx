import { useState, type FC } from "react";
import { deleteProduct, updateProduct, updateProductImage, type CreateProductResponse } from "~/services/Products";
import imagePlaceholder from "~/assets/image-placeholder.webp";
import { Switch } from "../common/switch";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { Button } from "../common/Button";
import { environment } from "~/services/Environment";

interface ProductItemProps extends CreateProductResponse {
    handleEdit?: (product: CreateProductResponse) => void;
    afterEdit?: () => void;
}

export const ProductItem: FC<ProductItemProps> = ({
    name,
    price,
    description,
    categories,
    hasStock,
    _id,
    company,
    imageUrl,
    recipe,
    handleEdit = () => { console.warn("No edit handler provided") },
    afterEdit = () => { console.warn("No after edit handler provided") }
}) => {

    const [isLoading, setIsLoading] = useState(false);
    const [isChecked, setIsChecked] = useState(hasStock);

    const handleStockChange = async () => {
        console.log(`Stock status for product ${_id} changed to: ${!isChecked}`);

        setIsLoading(true);
        const token = localStorage.getItem("token");
        if (!token) {
            console.error("Token not found in local storage");
            setIsLoading(false);
            return;
        }
        try {

            await updateProduct(token, _id, {
                name,
                price,
                description,
                categories,
                hasStock: !isChecked,
            })
            setIsLoading(false);
            setIsChecked(!isChecked);
        }
        catch (error) {
            console.error("Error updating product stock status:", error);
            setIsLoading(false);
        }
    }

    const submitImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            console.error("No file selected");
            return;
        }
        if (file.size > 2 * 1024 * 1024) { // 2MB
            alert("La imagen es demasiado grande. El tamaño máximo permitido es de 2MB.");
            return;
        }
        if (!file.type.startsWith("image/")) {
            alert("El archivo seleccionado no es una imagen válida.");
            return;
        }

        const token = localStorage.getItem("token");
        if (!token) {
            console.error("Token not found in local storage");
            setIsLoading(false);
            return;
        }

        try {
            const data = await updateProductImage(token, _id, file);
            console.log("Image uploaded successfully:", data);
        } catch (error) {
            console.error("Error uploading image:", error);
        }
        afterEdit();
    }
    const [hasLoadedImage, setHasLoadedImage] = useState(false);

    return (
        <div className="w-full max-w-xl border border-gray-200  rounded-lg ">

            <div className="flex flex-row items-start 
        max-w-xl
        gap-4 w-full 
        justify-start py-6 px-4 duration-300
        mx-auto">
                <label htmlFor={`image ${_id}`} className="object-cover w-38 h-32  ">
                    {!hasLoadedImage && <LoadingSpinner isLoading={true}  />}
                    {<img
                        src={imageUrl || imagePlaceholder}
                        alt="Product"
                        className={`w-38 h-30 mb-4 object-cover rounded-md 
                transition-transform duration-100 
                 hover:-translate-y-1 hover:cursor-pointer shadow ${hasLoadedImage ? "block" : "hidden"}`}
                        onLoad={() => setHasLoadedImage(true)}
                    />}
                </label>
                <input type="file" id={`image ${_id}`} className="hidden" onChange={submitImage} />
                <div className="w-full">
                    <div className="flex items-center gap-2 flex-row">

                        <span className=" w-full text-lg font-semibold mb-2 capitalize">{name} </span>

                    </div>
                    <span className="text-sm  text-gray-600 py-4 block"> {description}</span>
                    <p className="text-gray-600 mb-4">${price}</p>
                    <p className="text-sm text-gray-500 mb-2">Categories: {categories.join(", ")}</p>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500 ">Disponible: </span>
                        <Switch checked={isChecked} onChange={handleStockChange} />
                        <LoadingSpinner isLoading={isLoading} />
                    </div>

                </div>
            </div>
            <div className="w-full flex flex-row gap-2 px-2 pb-2 min-md:justify-end">
                <Button className="w-full max-w-52" onClick={() => handleEdit({
                    name,
                    price,
                    description,
                    categories,
                    hasStock: isChecked,
                    _id,
                    company,
                    imageUrl,
                    recipe
                })}> Editar</Button>
                <Button className="w-full max-w-52 " variant="secondary" onClick={async () => {
                    if (confirm("¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer.")) {

                        const token = localStorage.getItem("token");
                        if (!token) {
                            console.error("Token not found in local storage");
                            return;
                        }

                        await deleteProduct(token, _id)
                        afterEdit()
                    }
                }
                }> Eliminar</Button>
            </div>
        </div>
    );
}