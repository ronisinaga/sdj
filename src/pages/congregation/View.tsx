import { ContentHeader } from '@components';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Button } from '@profabric/react-components';

const View = () => {
  const [t] = useTranslation();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const add = () => {
    navigate('add');
  };
  const edit = () => {
    navigate('edit/1');
  }
  const handleClose = () =>{
    setShow(false);
  }
  const handleOpen = () =>{
    setShow(true);
  }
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
              <button type="button" className="btn btn-primary mb-2" onClick={add}>{t("general.label.add")}</button>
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
                        <th>{t("tableheader.congregation.action")}</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr className="align-middle">
                        <td>1.</td>
                        <td><Link to="detail/1">Nama Lengkap Jemaat 1</Link></td>
                        <td>Pria</td>
                        <td>Jawa</td>
                        <td>Kristen Protestan</td>
                        <td>02177889966</td>
                        <td>08123456789</td>
                        <td>jemaat1@gmail.com</td>
                        <td>Alamat rumah Nama Lengkap Jemaat 1</td>
                        <td>
                          <button type="button" className="btn btn-success mr-2 mb-2" onClick={edit}>{t("general.label.edit")}</button>
                          <button type="button" className="btn btn-danger" onClick={handleOpen}>{t("general.label.delete")}</button>
                        </td>
                    </tr>
                    <tr className="align-middle">
                        <td>2.</td>
                        <td><Link to="detail/1">Nama Lengkap Jemaat 1</Link></td>
                        <td>Pria</td>
                        <td>Jawa</td>
                        <td>Kristen Protestan</td>
                        <td>02177889966</td>
                        <td>08123456789</td>
                        <td>jemaat1@gmail.com</td>
                        <td>Alamat rumah Nama Lengkap Jemaat 1</td>
                        <td>
                          <button type="button" className="btn btn-success mr-2 mb-2" onClick={edit}>{t("general.label.edit")}</button>
                          <button type="button" className="btn btn-danger" onClick={handleOpen}>{t("general.label.delete")}</button>
                        </td>
                    </tr>
                    <tr className="align-middle">
                        <td>3.</td>
                        <td><Link to="detail/1">Nama Lengkap Jemaat 1</Link></td>
                        <td>Pria</td>
                        <td>Jawa</td>
                        <td>Kristen Protestan</td>
                        <td>02177889966</td>
                        <td>08123456789</td>
                        <td>jemaat1@gmail.com</td>
                        <td>Alamat rumah Nama Lengkap Jemaat 1</td>
                        <td>
                          <button type="button" className="btn btn-success mr-2 mb-2" onClick={edit}>{t("general.label.edit")}</button>
                          <button type="button" className="btn btn-danger" onClick={handleOpen}>{t("general.label.delete")}</button>
                        </td>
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
            <Modal show={show} onHide={handleClose}>
              <Modal.Header closeButton>
                <Modal.Title>{t("form.label.congregation.popupheader")}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {t("form.label.congregation.popupbody")}
              </Modal.Body>
              <Modal.Footer>
                <button type="button" className="btn btn-primary mr-2" onClick={handleClose}>{t("general.label.yes")}</button>
                <button type="button" className="btn btn-success" onClick={handleClose}>{t("general.label.close")}</button>
              </Modal.Footer>
            </Modal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default View;
