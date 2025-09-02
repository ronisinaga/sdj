import { ContentHeader } from '@components';
import { useTranslation } from 'react-i18next';
import { Button } from '@profabric/react-components';

const Congregation = () => {
  const [t] = useTranslation();
  const width = {
    width:"100px"
  };
  return (
    <div>
      <ContentHeader title={t("pageheader.label.congregation.view")} />
      <section className="content">
        <div className="container-fluid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">{t("pageheader.label.congregation.view")}</h3>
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
              <button type="button" className="btn btn-primary mb-2">{t("general.label.download")}</button>
              <div className="row mb-2">
                <div className="col-lg-6 col-12">
                  <select className="form-control" style={width}>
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
                        placeholder={t("general.label.search")}
                      />
                      <Button variant="default">{t("general.label.search")}</Button>
                  </div>
                </div>
              </div>
              <table className="table table-bordered">
                    <thead>
                    <tr>
                        <th>{t("tableheader.congregation.no")}</th>
                        <th>{t("tableheader.congregation.fullname")}</th>
                        <th>{t("tableheader.congregation.gender")}</th>
                        <th>{t("tableheader.congregation.ethnic")}</th>
                        <th>{t("tableheader.congregation.religion")}</th>
                        <th>{t("tableheader.congregation.homephone")}</th>
                        <th>{t("tableheader.congregation.mobilephone")}</th>
                        <th>{t("tableheader.congregation.email")}</th>
                        <th>{t("tableheader.congregation.address")}</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr className="align-middle">
                        <td>1.</td>
                        <td>Nama Lengkap Jemaat 1</td>
                        <td>Pria</td>
                        <td>Jawa</td>
                        <td>Kristen Protestan</td>
                        <td>02177889966</td>
                        <td>08123456789</td>
                        <td>jemaat1@gmail.com</td>
                        <td>Alamat rumah Nama Lengkap Jemaat 1</td>
                    </tr>
                    <tr className="align-middle">
                        <td>2.</td>
                        <td>Nama Lengkap Jemaat 1</td>
                        <td>Pria</td>
                        <td>Jawa</td>
                        <td>Kristen Protestan</td>
                        <td>02177889966</td>
                        <td>08123456789</td>
                        <td>jemaat1@gmail.com</td>
                        <td>Alamat rumah Nama Lengkap Jemaat 1</td>
                    </tr>
                    <tr className="align-middle">
                        <td>3.</td>
                        <td>Nama Lengkap Jemaat 1</td>
                        <td>Pria</td>
                        <td>Jawa</td>
                        <td>Kristen Protestan</td>
                        <td>02177889966</td>
                        <td>08123456789</td>
                        <td>jemaat1@gmail.com</td>
                        <td>Alamat rumah Nama Lengkap Jemaat 1</td>
                    </tr>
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
      </section>
    </div>
  );
};

export default Congregation;
