export const credentials: Record<string, {username:string;password:string;usertitle:string}>={
    OL:{
        username:process.env.OL_username!,
        password:process.env.OL_pwd!,
        usertitle:process.env.OL_usertitle!
        },
    TCLM:{
        username:process.env.TCLM_username!,
        password:process.env.TCLM_pwd!,
        usertitle:process.env.TCLM_usertitle!
    }
};