module.exports=(app)=>{
    const { router, controller }=app
    router.get('/', controller.home.index)
    router.get('/v1/project/getTemplateAllByType', controller.v1.project.getTemplateAllByType);
    router.get('/v1/project/getTemplateByValue', controller.v1.project.getTemplateByValue);
}