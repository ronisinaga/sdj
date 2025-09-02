import { ContentHeader } from '@components';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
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
      <ContentHeader title={t("pageheader.label.service.view")} />
      <section className="content">
        <div className="container-fluid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">{t("pageheader.label.service.view")}</h3>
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
                        <th>{t("tableheader.service.no")}</th>
                        <th>{t("tableheader.service.servicetype")}</th>
                        <th>{t("tableheader.service.congregation")}</th>
                        <th>{t("tableheader.service.startdate")}</th>
                        <th>{t("tableheader.service.enddate")}</th>
                        <th>{t("tableheader.service.church")}</th>
                        <th>{t("tableheader.service.pastor")}</th>
                        <th>{t("tableheader.service.additional")}</th>
                        <th>{t("tableheader.service.action")}</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr className="align-middle">
                        <td>1.</td>
                        <td>Baptis</td>
                        <td>Jemaat 1</td>
                        <td>10 Juni 2020</td>
                        <td>-</td>
                        <td>HKBP</td>
                        <td>Pdt. Surung Naibaho</td>
                        <td>Keterangan Baptis Sidi</td>
                        <td>
                          <button type="button" className="btn btn-success mr-2" onClick={edit}>{t("general.label.edit")}</button>
                          <button type="button" className="btn btn-danger" onClick={handleOpen}>{t("general.label.delete")}</button>
                        </td>
                    </tr>
                    <tr className="align-middle">
                        <td>2.</td>
                        <td>Baptis</td>
                        <td>Jemaat 2</td>
                        <td>10 Juni 2020</td>
                        <td>-</td>
                        <td>HKBP</td>
                        <td>Pdt. Surung Naibaho</td>
                        <td>Keterangan Baptis Sidi</td>
                        <td>
                          <button type="button" className="btn btn-success mr-2" onClick={edit}>{t("general.label.edit")}</button>
                          <button type="button" className="btn btn-danger" onClick={handleOpen}>{t("general.label.delete")}</button>
                        </td>
                    </tr>
                    <tr className="align-middle">
                        <td>3.</td>
                        <td>Baptis</td>
                        <td>Jemaat 3</td>
                        <td>10 Juni 2020</td>
                        <td>-</td>
                        <td>HKBP</td>
                        <td>Pdt. Surung Naibaho</td>
                        <td>Keterangan Baptis Sidi</td>
                        <td>
                          <button type="button" className="btn btn-success mr-2" onClick={edit}>{t("general.label.edit")}</button>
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
                <Modal.Title>{t("form.label.service.popupheader")}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {t("form.label.service.popupbody")}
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
