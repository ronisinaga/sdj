import { ContentHeader } from '@components';
import { useTranslation, withTranslation, WithTranslation  } from 'react-i18next';
import { Component, ChangeEvent } from 'react';
import LogDataService from '@app/services/log.service';
import { Link } from 'react-router-dom';
import ILogData from '@app/types/log'
import { Button } from '@profabric/react-components';


 interface Props extends WithTranslation {

 }

type State = {
  logs : Array<ILogData>
  currentLog : ILogData | null,
  currentIndex: number,
  searchLog: string
}

class Log extends Component<Props,State>{
  constructor(props:Props){
    super(props);
    this.onChangeSearchLog = this.onChangeSearchLog.bind(this);
    this.retrieveLogs = this.retrieveLogs.bind(this);
    this.refreshList = this.refreshList.bind(this);
    this.setActiveLog = this.setActiveLog.bind(this);
    this.searchLog = this.searchLog.bind(this);

    this.state = {
      logs: [],
      currentLog: null,
      currentIndex: -1,
      searchLog: "",
    }
  };

  componentDidMount(): void {
    this.retrieveLogs();
  }

  onChangeSearchLog(e:ChangeEvent<HTMLInputElement>){
    const searchLog = e.target.value;
    this.setState({
      searchLog: searchLog
    })
  }

  retrieveLogs(){
    LogDataService.getAll()
    .then((response:any) => {
      this.setState({
        logs: response.data
      });
      console.log(response.data);
    })
    .catch((e:Error) =>{
      console.log(e)
    });
  }

  refreshList(){
    this.retrieveLogs();
    this.setState({
      currentLog: null,
      currentIndex: -1
    });
  }

  setActiveLog(role:ILogData, index:number){
    this.setState({
      currentLog: role,
      currentIndex: index
    });
  }

  searchLog(){
    this.setState({
      currentLog: null,
      currentIndex: -1
    });
    LogDataService.findByName(this.state.searchLog)
    .then((response:any) => {
      this.setState({
        logs: response.data
      })
      console.log(response.data)
    })
    .catch((e:Error) =>{
      console.log(e);
    });
  }

  render(){
    const {searchLog, logs, currentLog, currentIndex} = this.state
    return (
      <div>
        <ContentHeader title={this.props.t("pageheader.label.log.view")} />
        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">{this.props.t("pageheader.label.log.view")}</h3>
                <div className="card-tools">
                  <button
                    type="button"
                    className="btn btn-tool"
                    data-widget="collapse"
                    data-toggle="tooltip"
                    title="Collapse"
                  >
                    <i className="fa fa-minus" />
                  </button>
                  <button
                    type="button"
                    className="btn btn-tool"
                    data-widget="remove"
                    data-toggle="tooltip"
                    title="Remove"
                  >
                    <i className="fa fa-times" />
                  </button>
                </div>
              </div>
              <div>
                  <div className="card-body">
                    <div className="row mb-2">
                      <div className="col-lg-6 col-12">
                        <select className="form-control" style={{width: "80px"}}>
                          <option value="5">5</option>
                          <option value="10">10</option>
                          <option value="20">20</option>
                          <option value="50">50</option>
                        </select>
                      </div>
                      <div className="col-lg-6 col-12 justify-content-end">
                        <div className='d-flex'>
                          <input
                              type="text"
                              className="form-control mr-2"
                              id="search"
                              placeholder={this.props.t("general.label.search")}
                              onChange={this.onChangeSearchLog}
                            />
                            <Button variant="default" onClick={this.searchLog}>{this.props.t("general.label.search")}</Button>
                        </div>
                      </div>
                    </div>
                    <table className="table table-bordered">
                      <thead>
                      <tr>
                          <th>{this.props.t("tableheader.log.no")}</th>
                        <th>{this.props.t("tableheader.log.fullname")}</th>
                        <th>{this.props.t("tableheader.log.email")}</th>
                        <th>{this.props.t("tableheader.log.before")}</th>
                        <th>{this.props.t("tableheader.log.after")}</th>
                        <th>{this.props.t("tableheader.log.action")}</th>
                        <th>{this.props.t("tableheader.log.time")}</th>

                      </tr>
                      </thead>
                      <tbody>
                      {logs && logs.map((log:ILogData,index:number) =>(
                        <tr className="align-middle">
                          <td>{index+1}</td>
                          <td>Roni Sinaga 1</td>
                          <td>dragonif01@gmail.com</td>
                          <td>{log.before}</td>
                          <td>{log.after}</td>
                          <td>{log.action}</td>
                          <td>{log.when}</td>
                      </tr>
                      ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="card-footer clearfix">
                    <ul className="pagination">
                      <li className="page-item">
                        <a className="page-link" href="#" aria-label="Previous">
                          <span aria-hidden="true">&laquo;</span>
                        </a>
                      </li>
                      <li className="page-item"><a className="page-link" href="#">1</a></li>
                      <li className="page-item"><a className="page-link" href="#">2</a></li>
                      <li className="page-item"><a className="page-link" href="#">3</a></li>
                      <li className="page-item">
                        <a className="page-link" href="#" aria-label="Next">
                          <span aria-hidden="true">&raquo;</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
          </div>
        </section>
      </div>
    );
  }
}

export default withTranslation()(Log)