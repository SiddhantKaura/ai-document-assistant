import { type Request, type Response } from "express";

export const health = (req: Request, res: Response) => {
    try {
        res.status(200).send({"status": "ok"})
    } catch(error){

    }
}