import type { Request, Response } from "express";
import issueService from "./issue.service";
import ResponseAll from "../../utility/respons";




const createIssue = async (req: Request, res: Response) => {

    try {
        const result = await issueService.issueInsert(req.body, req.user!);

        if (result.rows[0].error) {
            return ResponseAll(res, {
                "status": 400,
                "success": false,
                "message": "Issue creation failed",
                "error": result.rows[0].error
            })
        }
        ResponseAll(res, {
            "status": 200,
            "success": true,
            "message": "Issue created successfully",
            "data": result.rows[0]
        });

    } catch (error: any) {
        ResponseAll(res, {
            "status": 500,
            "success": false,
            "message": "Issue creation failed",
            "error": error.message
        });

    }

}


const getAllIssue = async (req: Request, res: Response) => {
    try {
        let issues = await issueService.getAllIssue();

        let data;

        const type = req.query.type as string;
        const status = req.query.status as string;
        const sort = req.query.sort as string;

        if (sort == 'newest') {
            data = issues.sort((a: any, b: any) => b.created_at - a.created_at);
        }
        if (type) {
            data = issues.filter((issue: any) => issue.type === type);
        }
        if (status) {
            data = data ? data.filter((issue: any) => issue.status === status) : issues.filter((issue: any) => issue.status === status);
        }


        ResponseAll(res, {
            "status": 200,
            "success": true,
            "message": "Issues fetched successfully",
            "data": data || issues
        });


    } catch (error: any) {
        ResponseAll(res, {
            "status": 500,
            "success": false,
            "message": "Issues fetching failed",
            "error": error.message
        });

    }

}

const updateIssue = async (req: Request, res: Response) => {
    try {
        const result = await issueService.updete(req.params.id, req.body, req.user!);
        console.log(result.rows[0], "from issue controller");
        if (!result.rows[0]) {
            return ResponseAll(res, {
                "status": 400,
                "success": false,
                "message": "Issue updation failed",
                "error": result.rows[0].error
            })
        }
        ResponseAll(res, {
            "status": 200,
            "success": true,
            "message": "Issue updated successfully",
            "data": result.rows[0]
        });

    } catch (error: any) {
        ResponseAll(res, {
            "status": 500,
            "success": false,
            "message": "Issue updation failed",
            "error": error.message
        });

    }

}

const getSingleIssue = async (req: Request, res: Response) => {
    try {
        const result = await issueService.getIssueById(req.params.id);
        if (!result.rows[0]) {
            return ResponseAll(res, {
                "status": 400,
                "success": false,
                "message": "Issue fetching failed",
                "error": result.rows[0].error
            })
        }
        ResponseAll(res, {
            "status": 200,
            "success": true,
            "message": "Issue fetched successfully",
            "data": result.rows[0]
        });

    } catch (error: any) {
        ResponseAll(res, {
            "status": 500,
            "success": false,
            "message": "Issue fetching failed",
            "error": error.message
        });

    }
}

const deleteIssue = async (req: Request, res: Response) => {
    try {
        const result = await issueService.deletebyId(req.params.id);
        if (!result.rows[0]) {
            return ResponseAll(res, {
                "status": 400,
                "success": false,
                "message": "Issue deletion failed",
                "error": result.rows[0].error
            })
        }
        ResponseAll(res, {
            "status": 200,
            "success": true,
            "message": "Issue deleted successfully",
            "data": result.rows[0]
        });

    } catch (error: any) {
        ResponseAll(res, {
            "status": 500,
            "success": false,
            "message": "Issue deletion failed",
            "error": error.message
        });

    }
}

export const issueController = {
    createIssue,
    getAllIssue,
    updateIssue,
    getSingleIssue,
    deleteIssue
}