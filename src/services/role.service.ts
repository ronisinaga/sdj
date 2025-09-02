import http from "../http-common";
import IRoleData from "@app/types/role";

class RoleDataService{
    getAll() {
        return http.get<Array<IRoleData>>("/roles");
    }

    get(id: string){
        return http.get<IRoleData>(`/roles/${id}`);
    }

    create(data: IRoleData){
        return http.post<IRoleData>("/roles",data);
    }
    
    update(data:IRoleData, id:any){
        return http.put<any>(`/roles/${id}`,data);
    }

    delete(id:any){
        return http.delete<any>(`/roles/${id}`);
    }

    deleteAll(){
        return http.delete<any>(`/roles`);
    }

    findByName(name:string){
        return http.get<Array<IRoleData>>(`/roles?role=${name}`);
    }
}

export default new RoleDataService();