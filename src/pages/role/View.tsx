import { ContentHeader } from '@components';
import { useTranslation, withTranslation, WithTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Button } from '@profabric/react-components';

import { Component, ChangeEvent } from 'react';
import RoleDataService from '@app/services/role.service';
import { Link } from 'react-router-dom';
import IRoleData from '@app/types/role'
import { toast } from 'react-toastify';

 interface Props extends WithTranslation {

 }

type State = {
  roles : Array<IRoleData>
  currentRole : IRoleData | null,
  currentIndex: number,
  searchRole: string,
  showPopup:boolean,
  submitted:boolean
}

class View extends Component<Props,State>{
  constructor(props:Props){
    super(props);
    this.onChangeSearchRole = this.onChangeSearchRole.bind(this);
    this.retrieveRoles = this.retrieveRoles.bind(this);
    this.refreshList = this.refreshList.bind(this);
    this.setActiveRole = this.setActiveRole.bind(this);
    this.searchRole = this.searchRole.bind(this);
    this.deleteRole = this.deleteRole.bind(this);
    this.goBack = this.goBack.bind(this);
    this.closePopup = this.closePopup.bind(this);
    this.openPopup = this.openPopup.bind(this);

    this.state = {
      roles: [],
      currentRole: null,
      currentIndex: -1,
      searchRole: "",
      showPopup:false,
      submitted:false
    }
  };

  componentDidMount(): void {
    this.retrieveRoles();
  }

  onChangeSearchRole(e:ChangeEvent<HTMLInputElement>){
    const searchRole = e.target.value;
    this.setState({
      searchRole: searchRole
    })
  }

  retrieveRoles(){
    RoleDataService.getAll()
    .then((response:any) => {
      this.setState({
        roles: response.data
      });
      console.log(response.data);
    })
    .catch((e:Error) =>{
      console.log(e)
    });
  }

  refreshList(){
    this.retrieveRoles();
    this.setState({
      currentRole: null,
      currentIndex: -1
    });
  }

  setActiveRole(role:IRoleData, index:number){
    this.setState({
      currentRole: role,
      currentIndex: index
    });
  }

  searchRole(){
    this.setState({
      currentRole: null,
      currentIndex: -1
    });
    RoleDataService.findByName(this.state.searchRole)
    .then((response:any) => {
      this.setState({
        roles: response.data
      })
      console.log(response.data)
    })
    .catch((e:Error) =>{
      console.log(e);
    });
  }

  deleteRole(){
    RoleDataService.delete(this.state.currentRole?.id)
    .then((response:any) =>{
      this.setState({
        currentRole: null,
        currentIndex: -1,
        submitted:true
      });
    })
    .catch((e:Error) =>{
      console.log(e);
    })
  }

  closePopup(){
    this.setState({
      showPopup: false
    })
  }

  openPopup(role:IRoleData){
    this.setState({
      currentRole: role,
      showPopup:true
    })
  }

  goBack(){
    this.retrieveRoles();
    this.setState({
      showPopup:false,
      submitted:false
    });
  }

  render(){
    const {searchRole, roles, currentRole, currentIndex,showPopup,submitted} = this.state
    return (
      <div>
        <ContentHeader title={this.props.t("pageheader.label.role.view")} />
        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">{this.props.t("pageheader.label.role.view")}</h3>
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
              {submitted?(
                  <div className="card-body">
                    <h4>{this.props.t("message.role.delete")}</h4>
                    <Button variant="success" onClick={this.goBack}>{this.props.t("general.label.back")}</Button>
                  </div>
                ):(
                <div>
                  <div className="card-body">
                    <Link to="/role/add" className="btn btn-primary text-center mb-2">
                      {this.props.t("general.label.add")}
                    </Link>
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
                              onChange={this.onChangeSearchRole}
                            />
                            <Button variant="default" onClick={this.searchRole}>{this.props.t("general.label.search")}</Button>
                        </div>
                      </div>
                    </div>
                    <table className="table table-bordered">
                      <thead>
                      <tr>
                          <th>{this.props.t("tableheader.role.no")}</th>
                          <th>{this.props.t("tableheader.role.role")}</th>
                          <th>{this.props.t("tableheader.role.action")}</th>
                      </tr>
                      </thead>
                      <tbody>
                      {roles && roles.map((role:IRoleData,index:number) =>(
                        <tr className="align-middle">
                          <td>{index+1}</td>
                          <td>{role.name}</td>
                          <td>
                            <Link to={`/role/edit/${role.id}`} className="btn btn-success text-center mr-2">
                              {this.props.t("general.label.edit")}
                            </Link>
                            <button type="button" className="btn btn-danger" onClick={() => this.openPopup(role)}>{this.props.t("general.label.delete")}</button>
                          </td>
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
                  <Modal show={showPopup} onHide={this.closePopup}>
                    <Modal.Header closeButton draggable>
                      <Modal.Title>{this.props.t("form.label.role.popupheader")}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                      {this.props.t("form.label.role.popupbody")}
                    </Modal.Body>
                    <Modal.Footer>
                      <button type="button" className="btn btn-primary mr-2" onClick={this.deleteRole}>{this.props.t("general.label.yes")}</button>
                      <button type="button" className="btn btn-success" onClick={this.closePopup}>{this.props.t("general.label.close")}</button>
                    </Modal.Footer>
                  </Modal>
                </div>
                )}
              </div>
          </div>
        </section>
      </div>
    );
  }
}

export default withTranslation()(View)