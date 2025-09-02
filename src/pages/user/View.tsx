import { ContentHeader } from '@components';
import { useTranslation, withTranslation, WithTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Button } from '@profabric/react-components';

import { Component, ChangeEvent } from 'react';
import UserDataService from '@app/services/user.service';
import { Link } from 'react-router-dom';
import IUserData from '@app/types/users';

 interface Props extends WithTranslation {

 }

type State = {
  users : Array<IUserData>
  currentUser : IUserData | null,
  currentIndex: number,
  searchUser: string,
  showPopup:boolean,
  submitted:boolean
}

class View extends Component<Props,State>{
  constructor(props:Props){
    super(props);
    this.onChangeSearchUser = this.onChangeSearchUser.bind(this);
    this.retrieveUsers = this.retrieveUsers.bind(this);
    this.refreshList = this.refreshList.bind(this);
    this.setActiveUser = this.setActiveUser.bind(this);
    this.searchUser = this.searchUser.bind(this);
    this.deleteUser = this.deleteUser.bind(this);
    this.goBack = this.goBack.bind(this);
    this.closePopup = this.closePopup.bind(this);
    this.openPopup = this.openPopup.bind(this);

    this.state = {
      users: [],
      currentUser: null,
      currentIndex: -1,
      searchUser: "",
      showPopup:false,
      submitted:false
    }
  };

  componentDidMount(): void {
    this.retrieveUsers();
  }

  onChangeSearchUser(e:ChangeEvent<HTMLInputElement>){
    const searchUser = e.target.value;
    this.setState({
      searchUser: searchUser
    })
  }

  retrieveUsers(){
    UserDataService.getAll()
    .then((response:any) => {
      this.setState({
        users: response.data
      });
      console.log(response.data);
    })
    .catch((e:Error) =>{
      console.log(e)
    });
  }

  refreshList(){
    this.retrieveUsers();
    this.setState({
      currentUser: null,
      currentIndex: -1
    });
  }

  setActiveUser(role:IUserData, index:number){
    this.setState({
      currentUser: role,
      currentIndex: index
    });
  }

  searchUser(){
    this.setState({
      currentUser: null,
      currentIndex: -1
    });
    UserDataService.findByName(this.state.searchUser)
    .then((response:any) => {
      this.setState({
        users: response.data
      })
      console.log(response.data)
    })
    .catch((e:Error) =>{
      console.log(e);
    });
  }

  deleteUser(){
    UserDataService.delete(this.state.currentUser?.membere_code)
    .then((response:any) =>{
      this.setState({
        currentUser: null,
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

  openPopup(role:IUserData){
    this.setState({
      currentUser: role,
      showPopup:true
    })
  }

  goBack(){
    this.retrieveUsers();
    this.setState({
      showPopup:false,
      submitted:false
    });
  }

  render(){
    const {searchUser, users, currentUser, currentIndex,showPopup,submitted} = this.state
    return (
      <div>
        <ContentHeader title={this.props.t("pageheader.label.user.view")} />
        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">{this.props.t("pageheader.label.user.view")}</h3>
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
                    <Link to="/user/add" className="btn btn-primary text-center mb-2">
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
                              onChange={this.onChangeSearchUser}
                            />
                            <Button variant="default" onClick={this.searchUser}>{this.props.t("general.label.search")}</Button>
                        </div>
                      </div>
                    </div>
                    <table className="table table-bordered">
                      <thead>
                      <tr>
                          <th>{this.props.t("tableheader.user.no")}</th>
                          <th>{this.props.t("tableheader.user.name")}</th>
                          <th>{this.props.t("tableheader.user.email")}</th>
                          <th>{this.props.t("tableheader.user.mobile_phone")}</th>
                          <th>{this.props.t("tableheader.user.role")}</th>
                          <th>{this.props.t("tableheader.user.action")}</th>
                      </tr>
                      </thead>
                      <tbody>
                      {users && users.map((user:IUserData,index:number) =>(
                        <tr className="align-middle">
                          <td>{index+1}</td>
                          <td>{user.short_name}</td>
                          <td>{user.email}</td>
                          <td>{user.mobile_phone}</td>
                          <td>{user.role}</td>
                          <td>
                            <Link to={`/role/edit/${user.email}`} className="btn btn-success text-center mr-2">
                              {this.props.t("general.label.edit")}
                            </Link>
                            <button type="button" className="btn btn-danger" onClick={() => this.openPopup(user)}>{this.props.t("general.label.delete")}</button>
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
                      <button type="button" className="btn btn-primary mr-2" onClick={this.deleteUser}>{this.props.t("general.label.yes")}</button>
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