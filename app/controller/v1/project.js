'use strict';

const Controller = require('egg').Controller;

class ProjectController extends Controller {
  // 根据类型获取模板
  async getTemplateAllByType(){
    const {ctx} = this
    const type = ctx.query.type
    ctx.body = await ctx.service.v1.project.getTemplateAllService(type);
  }
  // 根据value查询指定模板
  async getTemplateByValue(){
    const {ctx} = this
    const value = ctx.query.value
    ctx.body = await ctx.service.v1.project.getTemplateByValueService(value);
  }
}

module.exports = ProjectController;
