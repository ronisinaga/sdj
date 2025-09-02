import { ContentHeader } from '@components';
import { withTranslation, WithTranslation } from 'react-i18next';
import { Link} from 'react-router-dom';
import { Button } from '@profabric/react-components';
import RoleDataService from '@app/services/role.service';
import IRoleData from '@app/types/role';
import { Component, ChangeEvent } from 'react';

interface Props extends WithTranslation{
  
};

type State = IRoleData & {
  submitted: boolean
};

class Add extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.onChangeRole = this.onChangeRole.bind(this);
    this.saveRole = this.saveRole.bind(this);
    this.newRole = this.newRole.bind(this);

    this.state = {
      id: null,
      name: "",
      createdBy: 0,
      updatedBy: 0,
      submitted: false
    };
  }

  onChangeRole(e: ChangeEvent<HTMLInputElement>) {
    this.setState({
      name: e.target.value
    });
  }

  saveRole() {
    const data: IRoleData = {
      name: this.state.name,
      createdBy: this.state.createdBy,
      updatedBy: this.state.updatedBy,
    };

    RoleDataService.create(data)
      .then((response: any) => {
        this.setState({
          id: response.data.id,
          name: response.data.name,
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

  newRole() {
    this.setState({
      id: null,
      name: "",
      createdBy: 0,
      updatedBy: 0,
      submitted: false
    });
  }

  render() {
    const { submitted, name, createdBy, updatedBy } = this.state;
    //const [t] = useTranslation();
    
    const back = () => {
        //this.navigation("/role");
    };

    return (
      <div>
        <ContentHeader title={this.props.t("pageheader.label.role.add")} />
        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">{this.props.t("pageheader.label.role.add")}</h3>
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
                    <button className="btn btn-success mr-2" onClick={this.newRole}>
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
                      {this.props.t("form.label.role.name")}
                    </label>
                    <div className="col-sm-10">
                      <input
                        type="email"
                        className="form-control"
                        id="inputName"
                        placeholder="Name"
                        onChange={this.onChangeRole}
                        value={name}
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <div className="offset-sm-2 col-sm-10">
                      <Button variant="success" className='mr-2' onClick={this.saveRole}>{this.props.t("general.label.save")}</Button>
                      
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