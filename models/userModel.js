class UserModel {
    constructor(db) 
    {
        this.db = db;
    }
    async getUser(fonction, email)
    {
        try
        {
            const [rows] = await this.db.query(`SELECT * FROM ${fonction} WHERE email = ?`,[email]);
            if(rows.length !== 1)
            {
                return {
                    error: false
                }
            }
            else
            {
                return rows[0];
            }
        }
        catch(e)
        {
            console.log(e);
            return ;
        }
    }
    
}

module.exports = {UserModel};