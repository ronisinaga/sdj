import { ContentHeader } from '@components';
import { withTranslation, WithTranslation } from 'react-i18next';
import { Button } from '@profabric/react-components';
import { Link} from 'react-router-dom';
import { Component, ChangeEvent } from 'react';
import RoleDataService from '@app/services/role.service';
import IRoleData from '@app/types/role'

interface Props extends WithTranslation {

}
type State = {
  currentRole: IRoleData,
  message: string,
  submitted: boolean
};

class Edit extends Component<Props, State> {
  constructor(props: Props){
    super(props);
    this.onChangeRole = this.onChangeRole.bind(this);
    this.getRole = this.getRole.bind(this);
    this.updateRole = this.updateRole.bind(this);
    
    this.state = {
      currentRole: {
        id: null,
        name: "",
        createdBy: 0,
        updatedBy: 0
      },
      message: "",
      submitted: false
    };
  }

  componentDidMount(): void {
    const url = window.location.href;
    const ids = url.split('/')[5];
    this.getRole(ids);
  }

  onChangeRole(e: ChangeEvent<HTMLInputElement>){
    const name = e.target.value;
    this.setState(function (prevState){
      return {
        currentRole: {
          ...prevState.currentRole,
          name: name,
        },
      };
    });
  }

  getRole(id:any){
    RoleDataService.get(id)
    .then((response: any) => {
      this.setState({
        currentRole : response.data,
      });
      console.log(response.data);
    })
    .catch((e:Error) => {
      console.log(e)
    })
  }

  updateRole(){
    const data : IRoleData = {
      id: this.state.currentRole.id,
      name: this.state.currentRole.name,
      createdBy: this.state.currentRole.createdBy,
      updatedBy: this.state.currentRole.updatedBy
    }

    RoleDataService.update(
      this.state.currentRole,
      this.state.currentRole.id
    )
    .then((response:any) => {
      this.setState({
        message: "Hak akses berhasil diupdate",
        submitted:true
      });
      console.log(response.data)
    })
    .catch((e:Error) =>{
      console.log(e)
    });
  }

  render() {
    const { currentRole, submitted } = this.state;
    return (
      <div>
        <ContentHeader title={this.props.t("pageheader.label.role.edit")} />
        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">{this.props.t("pageheader.label.role.edit")}</h3>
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
                    <h4>{this.props.t("message.role.edit")}</h4>
                    <Link to="/role" className="btn btn-danger text-center">
                      {this.props.t("general.label.back")}
                    </Link>
                  </div>
                ):(
                  <form className="form-horizontal">
                    <div className="form-group row">
                      <label htmlFor="inputName" className="col-sm-2 col-form-label">
                        {this.props.t("form.label.role.name")}
                      </label>
                      <div className="col-sm-10">
                        <input
                          type="email"
                          className="form-control"
                          id="inputName"
                          placeholder="Name"
                          onChange={this.onChangeRole}
                          value={currentRole.name}
                        />
                      </div>
                    </div>
                    <div className="form-group row">
                      <div className="offset-sm-2 col-sm-10">
                        <Button variant="success" className='mr-2' onClick={this.updateRole}>{this.props.t("general.label.update")}</Button>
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

export default withTranslation()(Edit)
