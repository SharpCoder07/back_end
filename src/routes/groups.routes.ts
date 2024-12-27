import { GroupsController } from "../controllers/groups.controller";
import { Router } from "express";

const groupRoutes = Router();
const groupsController = new GroupsController();

groupRoutes.get('/groups', groupsController.index.bind(groupsController));
groupRoutes.get('/groups/:id', groupsController.show.bind(groupsController));
groupRoutes.post('/groups', groupsController.create.bind(groupsController));
groupRoutes.put('/groups/:id', groupsController.update.bind(groupsController));
groupRoutes.delete('/groups/:id', groupsController.destroy.bind(groupsController));
groupRoutes.get('/groups-with-checklists', groupsController.getGroupsWithChecklists.bind(groupsController));
groupRoutes.get('/groups-list', groupsController.groupList.bind(groupsController));

export default groupRoutes