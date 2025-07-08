import { useState, type FC } from "react";
import { Input } from "../common/Input";
import { Label } from "../common/Label";
import { createTable, updateTable, type CreateTableProps } from "~/services/Tables";
import { Button } from "../common/Button";

export interface TableFormProps {
    aferSubmit: () => void;
    cleanForm: () => void;
    data: CreateTableProps & { _id?: string };
    setData: (data: CreateTableProps & { _id: string }) => void;

}

export const TableForm: FC<TableFormProps> = ({ aferSubmit, data, setData, cleanForm }) => {

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) {
            console.error("Token not found in local storage");
            return;
        }
        try {
            if (data._id) {
                console.log("Updating table with data:", data);
                const response = await updateTable(token, data._id, data);
                console.log("Table updated successfully:", response);
                aferSubmit()
                return
            }
            console.log("Creating new table with data:", data);
            const response = await createTable(token, data);
            console.log("Table created successfully:", response);
            aferSubmit()
        }
        catch (error) {
            console.error("Error creating or updating table:", error);
            alert("Error al crear o modificar la mesa. Por favor, inténtalo de nuevo.");
            return;
        }
    }
    const onChange = (event: React.ChangeEvent<HTMLInputElement| HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setData({
            ...data,
            [name]: value,
            _id: data._id ?? "",
        });
    }



    return <form onSubmit={onSubmit} className=" mx-auto rounded-xl
     w-xl px-6 py-4 border border-gray-200 max-md:w-11/12 bg-white mt-24">
        <span className=" block mb-2 text-xl font-bold text-gray-900 ">
            {
                data._id?.length ?
                    `Modificar mesa: ${data.name}` :
                    `Crear nueva mesa`
            }

        </span>
        <Label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 ">
            Nombre de la mesa:
            <Input value={data.name} onChange={onChange} name="name" id="name"></Input>
        </Label>
          <Label htmlFor="code" className="block mb-2 text-sm font-medium text-gray-900 ">
            Código de la mesa:
            <Input value={data.code} onChange={onChange} type="number" name="code" id="code"></Input>
        </Label>
        <Label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900 ">
            Descripción de la mesa:
            <textarea className="outline-0 border border-gray-300 rounded-md p-2 focus:border-red-500 focus:ring-red-500 height-48 w-full "
                rows={2}
                onChange={onChange} value={data?.description} id="description" name="description" required></textarea>
        </Label>
      
        <div className="flex flex-row gap-2 justify-end mt-4">

            <Button type="submit">{
                data._id?.length ? "Modificar mesa" : "Crear mesa"
            }</Button>
            <Button type="button" variant="secondary" onClick={() => { cleanForm() }}>
                Cancelar
            </Button>
        </div>
    </form>
}