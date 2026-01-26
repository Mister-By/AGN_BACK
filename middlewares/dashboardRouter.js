const { controllers } = require("../utils/controllers");


const dashboardRouter = (req, res)=>{
    const fonction = req.fonction;
    const controller = controllers[fonction];
    
    if(!controller)
    {
        res.json({
                error: true,
                "message": "Role Incorrect"
        });
    }
    return controller.getDataDashboardAdmin(req, res);
}
module.exports =  {dashboardRouter};