import type { FC } from "react";
import { deleteTable, updateTableImage, type CreateTableProps, type CreateTableResponse } from "~/services/Tables";
import { Button } from "../common/Button";
import table from "~/assets/table.jpg";


export const TableItem: FC<CreateTableResponse
    & {
        modifyTable?: (table: CreateTableProps & { _id: string }) => void;
        fetchTables?: () => void;
    }
> = ({
    __v,
    _id,
    code,
    description,
    modifyTable = () => { console.warn("No modify handler provided") },
    name,
    imageUrl,
    company,
    createdAt,
    updatedAt,
    fetchTables
}) => {

        return (
            <div className="h-full rounded-xl w-xl px-6 py-4  border border-gray-200 flex 
        flex-row items-start gap-4 bg-white m-auto justify-between max-md:w-full max-md:flex-col">
                <div className="flex flex-row items-start gap-4">
                    <label htmlFor={`id-image-${_id}`} className="cursor-pointer">

                        <img src={imageUrl || table} alt="Table" className="rounded w-32 h-32 object-cover   shadow hover:-translate-y-0.5 transition-transform" />
                    </label>
                    <input type="file" className="hidden" id={`id-image-${_id}`}
                        onChange={async (e) => {
                            e.preventDefault();
                            const token = localStorage.getItem("token");
                            if (!token) {
                                alert("No tienes permiso para modificar esta mesa");
                                return;
                            }
                            const file = e.target.files?.[0];
                            if (!file) {
                                alert("No se ha seleccionado ninguna imagen");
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
                            try {
                                await updateTableImage(token, _id, file);
                                fetchTables?.();
                            }
                            catch (error) {
                                console.error("Error uploading image:", error);
                                alert("Error al subir la imagen. Por favor, inténtalo de nuevo.");
                            }

                        }}

                    />
                    <div>

                        <span className="text-lg font-bold text-gray-900"> {name}</span>
                        <p className="text-gray-700">{description}</p>
                        <p>Codigo: {code}</p>
                    </div>
                </div>

                <div className="flex flex-col items-end justify-between gap-4  max-md:w-full max-md:flex-row-reverse">
                    <Button variant="primary"
                        className="w-full"
                        onClick={() => {
                            modifyTable({
                                _id,
                                description,
                                name,
                                code: code
                            })
                        }}
                    >
                        Editar
                    </Button>
                    <Button variant="secondary" onClick={() => {
                        if (!localStorage.getItem("token")) {
                            alert("No tienes permiso para eliminar esta mesa");
                            return;
                        }
                        deleteTable(localStorage.getItem("token") || "", _id)
                            .then(() => {
                                if (typeof fetchTables === "function") {
                                    fetchTables();
                                }
                            })
                            .catch((error) => {
                                console.error("Error deleting table:", error);
                            })
                    }}>
                        Eliminar
                    </Button>
                </div>
            </div>
        );
    }