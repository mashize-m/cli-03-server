'use strict';

const Controller = require('egg').Controller;

class HomeController extends Controller {
  async index() {
    const {ctx} = this
    // ctx.body = ADD_TEMPLATE
    ctx.body = 'hello egg'
  }
}

module.exports = HomeController;
