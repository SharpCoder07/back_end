import { GroupsController } from "../controllers/groups.controller";
import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";

const groupRoutes = Router();
const groupsController = new GroupsController();

groupRoutes.get('/list', checkPermission('group', 'read'), groupsController.groupList.bind(groupsController));
groupRoutes.get('/', checkPermission('group', 'read'), groupsController.index.bind(groupsController));
groupRoutes.get('/list', checkPermission('group', 'read'), groupsController.groupList.bind(groupsController));
groupRoutes.get('/:id', checkPermission('group', 'view'), groupsController.show.bind(groupsController));
groupRoutes.post('/', checkPermission('group', 'write'), groupsController.create.bind(groupsController));
groupRoutes.put('/:id', checkPermission('group', 'edit'), groupsController.update.bind(groupsController));
groupRoutes.delete('/:id', checkPermission('group', 'delete'), groupsController.destroy.bind(groupsController));
groupRoutes.get('/dynamic/list', checkPermission('group', 'read'), groupsController.getListByField);

export default groupRoutes