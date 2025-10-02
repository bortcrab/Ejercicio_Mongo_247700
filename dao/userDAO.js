import db from "../config/db.js";
import { ObjectId } from "mongodb";

export default class UserDAO {
    constructor() {
        this.db = new db();
        this.collection = this.db.obtenerColeccion('users');
    }

    async crear(user) {
        try {
            const result = await this.collection.insertOne(user);
            console.log(result);
            return result.insertedId;
        } catch (error) {
            throw error;
        }
    }

    async obtenerTodos() {
        try {
            const usuarios = await this.collection.find().toArray();
            return usuarios;
        } catch (error) {
            throw error;
        }
    }

    async obtenerPorID(id) {
        try {
            const usuario = await this.collection.findOne({ _id: new ObjectId(id) });
            return usuario;
        } catch (error) {
            throw error;
        }
    }

    async actualizar(id, nuevoUsuario) {
        await this.collection.updateOne({ _id: new ObjectId(id) }, { $set: nuevoUsuario });
        return 'Usuario actualizado correctamente';
    }

    async eliminar(id) {
        const result = await this.collection.deleteOne({ _id: new ObjectId(id) });
        return result;
    }
}