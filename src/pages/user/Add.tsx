import { ContentHeader } from '@components';
import { withTranslation, WithTranslation } from 'react-i18next';
import { Link} from 'react-router-dom';
import { Button } from '@profabric/react-components';
import UserDataService from '@app/services/user.service';
import RoleDataService from '@app/services/role.service';
import IUserData from '@app/types/users';
import { Component, ChangeEvent } from 'react';
import IRoleData from '@app/types/role'

interface Props extends WithTranslation{
  
};

type State = IUserData & {
  roles: [],
  submitted: boolean
};

class Add extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.onChangeShortName = this.onChangeShortName.bind(this);
    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.onChangeRetypePassword = this.onChangeRetypePassword.bind(this);
    this.onChangeMobilePhone = this.onChangeMobilePhone.bind(this);
    this.onChangeRole = this.onChangeRole.bind(this);
    this.saveUser = this.saveUser.bind(this);
    this.newUser = this.newUser.bind(this);

    this.state = {
      member_code: "",
      short_name: "",
      email: "",
      mobile_phone: "",
      user_attempt: "0",
      last_login: "",
      role: 0,
      role_name: "",
      password: "",
      retype: "",
      createdBy: 0,
      updatedBy: 0,
      roles: [],
      submitted: false
    };
  }

  componentDidMount(): void {
    this.retrieveRoles();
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

  onChangeShortName(e: ChangeEvent<HTMLInputElement>) {
    this.setState({
      short_name: e.target.value
    });
  }
  onChangeEmail(e: ChangeEvent<HTMLInputElement>) {
    this.setState({
      email: e.target.value
    });
  }
  onChangePassword(e: ChangeEvent<HTMLInputElement>) {
    this.setState({
      email: e.target.value
    });
  }

  onChangeRetypePassword(e: ChangeEvent<HTMLInputElement>) {
    this.setState({
      password: e.target.value
    });
  }

  onChangeMobilePhone(e: ChangeEvent<HTMLInputElement>) {
    this.setState({
      mobile_phone: e.target.value
    });
  }

  onChangeRole(e: ChangeEvent<HTMLSelectElement>) {
    this.setState({
      role: Number(e.target.value)
    });
  }

  saveUser() {
    const data: IUserData = {
      member_code: "",
      short_name: this.state.short_name,
      email: "",
      mobile_phone: "",
      user_attempt: "0",
      last_login: "",
      role: 0,
      role_name: "",
      password: "",
      retype: "",
      createdBy: this.state.createdBy,
      updatedBy: this.state.updatedBy,
    };

    UserDataService.create(data)
      .then((response: any) => {
        this.setState({
          short_name: response.data.short_name,
          createdBy: response.data.createdBy,
          updatedBy: response.data.updatedBy,
          submitted: true
        });
        console.log(response.data);
      })
      .catch((e: Error) => {
        console.log(e);
      });
  }

  newUser() {
    this.setState({
      member_code: "",
      short_name: "",
      email: "",
      mobile_phone: "",
      user_attempt: "0",
      last_login: "",
      role: 0,
      role_name: "",
      password: "",
      retype: "",
      createdBy: 0,
      updatedBy: 0,
    });
  }

  render() {
    const { submitted,member_code, short_name,email,mobile_phone,user_attempt,last_login,role,roles,role_name,password,retype, createdBy, updatedBy } = this.state;
    //const [t] = useTranslation();
    
    const back = () => {
        //this.navigation("/role");
    };

    return (
      <div>
        <ContentHeader title={this.props.t("pageheader.label.user.add")} />
        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">{this.props.t("pageheader.label.user.add")}</h3>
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
              <div className="card-body">
                {submitted?(
                  <div>
                    <h4>{this.props.t("message.role.add")}</h4>
                    <button className="btn btn-success mr-2" onClick={this.newUser}>
                      {this.props.t("general.label.add")}
                    </button>
                    <Link to="/role" className="btn btn-danger text-center">
                      {this.props.t("general.label.back")}
                    </Link>
                  </div>
                ):(
                  <form className="form-horizontal">
                  <div className="form-group row">
                    <label htmlFor="inputName" className="col-sm-2 col-form-label">
                      {this.props.t("form.label.user.name")}
                    </label>
                    <div className="col-sm-10">
                      <input
                        type="text"
                        className="form-control"
                        id="inputName"
                        placeholder="Name"
                        onChange={this.onChangeShortName}
                        value={short_name}
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <label htmlFor="inputEmail" className="col-sm-2 col-form-label">
                      {this.props.t("form.label.user.email")}
                    </label>
                    <div className="col-sm-10">
                      <input
                        type="email"
                        className="form-control"
                        id="inputEmail"
                        placeholder="Email"
                        onChange={this.onChangeEmail}
                        value={email}
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <label htmlFor="inputPhone" className="col-sm-2 col-form-label">
                      {this.props.t("form.label.user.phone")}
                    </label>
                    <div className="col-sm-10">
                      <input
                        type="text"
                        className="form-control"
                        id="inputPhone"
                        placeholder="Phone"
                        onChange={this.onChangeMobilePhone}
                        value={mobile_phone}
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <label htmlFor="inputRole" className="col-sm-2 col-form-label">
                      {this.props.t("form.label.user.role")}
                    </label>
                    <div className="col-sm-10">
                      <select
                        className="form-control"
                        id="inputRole"
                        onChange={this.onChangeRole}
                      >
                        {roles && roles.map((role:IRoleData,index:number) =>(
                          <option value={role.id}>{role.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="form-group row">
                    <label htmlFor="inputPassword" className="col-sm-2 col-form-label">
                      {this.props.t("form.label.user.password")}
                    </label>
                    <div className="col-sm-10">
                      <input
                        type="password"
                        className="form-control"
                        id="inputPassword"
                        placeholder="Password"
                        onChange={this.onChangePassword}
                        value={password}
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <label htmlFor="inputRetype" className="col-sm-2 col-form-label">
                      {this.props.t("form.label.user.retype")}
                    </label>
                    <div className="col-sm-10">
                      <input
                        type="password"
                        className="form-control"
                        id="inputRetype"
                        placeholder="Retype Password"
                        onChange={this.onChangeRetypePassword}
                        value={password}
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <div className="offset-sm-2 col-sm-10">
                      <Button variant="success" className='mr-2' onClick={this.saveUser}>{this.props.t("general.label.save")}</Button>
                      
                        <Link to="/role" className="btn btn-danger text-center">
                          {this.props.t("general.label.back")}
                        </Link>
                    </div>
                  </div>
                </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }
}

export default withTranslation()(Add)