import http from "../http-common";
import ILogData from "@app/types/log";

class LogDataService{
    getAll() {
        return http.get<Array<ILogData>>("/logs");
    }

    get(id: string){
        return http.get<ILogData>(`/logs/${id}`);
    }

    create(data: ILogData){
        return http.post<ILogData>("/logs",data);
    }
    
    update(data:ILogData, id:any){
        return http.put<any>(`/logs/${id}`,data);
    }

    delete(id:any){
        return http.delete<any>(`/logs/${id}`);
    }

    deleteAll(){
        return http.delete<any>(`/logs`);
    }

    findByName(name:string){
        return http.get<Array<ILogData>>(`/logs?log=${name}`);
    }
}

export default new LogDataService();