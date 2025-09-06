import { Router } from "express"
import { handleURL, handlevisited, handlRedirect } from "../controllers/url.controller.js";
const router = Router();

router.route("/").get(handleURL);
router.route("/:id").post(handlRedirect)
router.route("/:id").get(handlevisited)

export default router;