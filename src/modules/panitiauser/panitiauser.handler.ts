import type { Request, Response } from 'express';

const listPanitiaUser = async (
    _req: Request,
    res: Response
): Promise<void> => {
    
}

const getPanitiaUser = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json(req.user);
};

const postPanitiaUser = async (
    req: Request,
    res: Response
): Promise<void> => {
    
}

const deletePanitiaUser = async (
    req: Request,
    res: Response
): Promise<void> => {
    
}

export {
    listPanitiaUser,
    getPanitiaUser,
    postPanitiaUser,
    deletePanitiaUser
}
