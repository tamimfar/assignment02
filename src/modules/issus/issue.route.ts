import { Router } from "express";

import auth from "../../middlewares/auth";
import { issueController } from "./issus.controller";
import { USER_ROLE } from "../../types";


const router = Router();


router.post('/', auth(USER_ROLE.maintainer, USER_ROLE.contributor), issueController.createIssue);
router.get('/', auth(USER_ROLE.maintainer, USER_ROLE.contributor), issueController.getAllIssue);
router.get('/:id', auth(USER_ROLE.maintainer, USER_ROLE.contributor), issueController.getSingleIssue);
router.put('/:id', auth(USER_ROLE.maintainer, USER_ROLE.contributor), issueController.updateIssue);
router.delete('/:id', auth(USER_ROLE.maintainer), issueController.deleteIssue);








const issueRoute = { router }

export default issueRoute