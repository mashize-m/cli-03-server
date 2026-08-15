'use strict';

const Service = require('egg').Service;

class ProjectService extends Service {
  async getTemplateAllService(type) {
    const { app } = this;
    const res = await app.mysql.query('select * from cli where type=(?)', type);;
    return res;
  }

  async getTemplateByValueService(value) {
    const { app } = this;
    // 第一种方式
    const res = await app.mysql.query('select * from cli where value=(?)', value);

    // 第二种方式
    // const res = await app.mysql.select('cli', {
    //   where: { value: value }, // WHERE 条件
    //   columns: [ 'name', 'value', 'npmName', 'version' ], // 要查询的表字段（要显示的表字段）select id，age from users
    //   orders: [[ 'id' ]], // 排序方式
    //   // limit: 10, // 返回数据量
    //   // offset: 0, // 数据偏移量  (pageNum-1)*limit
    // });

    // 第三种方式
    // const res = await app.mysql.get('cli', { value: value }); 
    return res || {};
  }
}

module.exports = ProjectService;
