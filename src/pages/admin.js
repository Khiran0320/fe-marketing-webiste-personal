import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { useSession } from "next-auth/react";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";

const initialData = [
  {
    EtpId: "8c7768a0-6be2-4fbf-9c92-ae39b3165200",
    EtpIndexName: "cardano",
    EtpIndexProviders: {
      ftse: {
        active: true,
        name: "ftse",
        path: "/data/FTSE_DA_Single_Asset/Cardano",
        type: "sftp",
        username: "Fineqia5376",
      },
    },
  },
];

const initialDataSchedule = [
  {
    EtpId: "8c7768a0-6be2-4fbf-9c92-ae39b3165200",
    EtpIndexName: "cardano",
    EtpIndexProviders: {
      ftse: {
        active: true,
        name: "ftse",
        path: "/api/cron/hourly-ftse-sync",
        crontab: "1 * * * 1-5",
      },
    },
  },
];

export default function Admin({}) {
  const { data: session, status } = useSession();
  const [items, setItems] = useState(initialData);
  const [itemsSchedule, setItemsSchedule] = useState(initialDataSchedule);

  const addItem = () => {
    const newItem = {
      EtpId: "8c7768a0-6be2-4fbf-9c92-ae39b3165200",
      EtpIndexName: "cardano",
      EtpIndexProviders: {
        ftse: {
          active: false,
          name: "",
          path: "",
          type: "",
          username: "",
        },
      },
    };

    setItems([...items, newItem]);
  };

  const addItemSchedule = () => {
    const newItem = {
      EtpId: "8c7768a0-6be2-4fbf-9c92-ae39b3165200",
      EtpIndexName: "cardano",
      EtpIndexProviders: {
        ftse: {
          active: true,
          name: "ftse",
          path: "/api/cron/...",
          crontab: "* * * * *",
        },
      },
    };

    setItemsSchedule([...itemsSchedule, newItem]);
  };

  const updateItem = (id, newName) => {
    const updatedItems = items.map((item) => {
      if (item.id === id) {
        return {
          ...item,
        };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const updateItemSchedule = (id, newName) => {
    const updatedItems = itemsSchedule.map((item) => {
      if (item.id === id) {
        return {
          ...item,
        };
      }
      return item;
    });
    setItemsSchedule(updatedItems);
  };

  return (
    <>
      <Head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
      </Head>
      <Layout darkModeFooter={true} className="position-relative" social={false}>
        <div className="position-relative pt-5">
          <div className="container position-relative  pt-5 px-3">
            <Breadcrumb />

            <div className="mb-5">
              {status === "loading" && <p>Loading...</p>}
              {status === "authenticated" && (
                <>
                  <div style={{ maxWidth: "min-content" }}>
                    <h1>
                      Welcome back, <strong style={{ color: "#a1bfbe" }}>{session.user.email}</strong>
                    </h1>
                  </div>

                  <Link passHref href="/api/auth/signout">
                    <button className="btn btn-secondary d-block mb-3" style={{ marginLeft: "auto" }}>
                      Sign Out
                    </button>
                  </Link>

                  <div className="col-xl-12 col-md-12 mb-4 mb-md-0">
                    <div className="card card-hover mb-3">
                      <div className="card-body">
                        <div className="ps-4">
                          <h3 className="h4 pb-1 mb-2">Providers</h3>
                          <small className="pb-1 mb-2">Click on cell to edit provider values.</small>
                          <div className="mt-5">
                            <table className="admin-table w-100">
                              <thead>
                                <tr>
                                  <th>Provider</th>
                                  <th>Active</th>
                                  <th>Name</th>
                                  <th>Path</th>
                                  <th>Type</th>
                                  <th>Username</th>
                                  <th>Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {items.map((item) => (
                                  <tr id="ftseRow" key={item.name}>
                                    <td>FTSE</td>
                                    <td>
                                      <select id="active" className="form-select">
                                        <option value="true">true</option>
                                        <option value="false">false</option>
                                      </select>
                                    </td>
                                    <td suppressContentEditableWarning="true" contentEditable="true" id="name">
                                      {item.EtpIndexProviders.ftse.name}
                                    </td>

                                    <td suppressContentEditableWarning="true" contentEditable="true" id="path">
                                      {item.EtpIndexProviders.ftse.path}
                                    </td>
                                    <td suppressContentEditableWarning="true" contentEditable="true" id="type">
                                      {item.EtpIndexProviders.ftse.type}
                                    </td>
                                    <td suppressContentEditableWarning="true" contentEditable="true" id="username">
                                      {item.EtpIndexProviders.ftse.username}
                                    </td>
                                    <td>
                                      <button className="btn btn-outline-secondary btn-icon" onClick={() => updateItem(item.id, item)}>
                                        <i className="fa fa-edit" style={{ color: "green" }}></i>
                                      </button>
                                      <button className="btn btn-outline-secondary btn-icon ms-3">
                                        <i className="fa fa-trash" style={{ color: "tomato" }}></i>
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>

                            <button className="btn btn-primary d-block mb-1 mt-3" onClick={addItem}>
                              Add new
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="card card-hover mb-3">
                      <div className="card-body">
                        <div className="ps-4">
                          <h3 className="h4 pb-1 mb-2">Schedulers</h3>
                          <small className="pb-1 mb-2">Change when to pull data per each provider.</small>
                          <div className="mt-5">
                            <table className="admin-table w-100">
                              <thead>
                                <tr>
                                  <th>Provider</th>
                                  <th>Active</th>
                                  <th>Path</th>
                                  <th>Crontab</th>
                                  <th>Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {itemsSchedule.map((item) => (
                                  <tr id="ftseRow" key={item.name}>
                                    <td>FTSE</td>
                                    <td>
                                      <select id="active" className="form-select">
                                        <option value="true">true</option>
                                        <option value="false">false</option>
                                      </select>
                                    </td>
                                    <td suppressContentEditableWarning="true" contentEditable="true" id="path">
                                      {item.EtpIndexProviders.ftse.path}
                                    </td>
                                    <td suppressContentEditableWarning="true" contentEditable="true" id="crontab">
                                      {item.EtpIndexProviders.ftse.crontab}
                                    </td>
                                    <td>
                                      <button className="btn btn-outline-secondary btn-icon" onClick={() => updateItemSchedule(item.id, item)}>
                                        <i className="fa fa-edit" style={{ color: "green" }}></i>
                                      </button>
                                      <button className="btn btn-outline-secondary btn-icon ms-3">
                                        <i className="fa fa-trash" style={{ color: "tomato" }}></i>
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>

                            <button className="btn btn-primary d-block mb-1 mt-3" onClick={addItemSchedule}>
                              Add new
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {status === "unauthenticated" && (
                <>
                  <Link passHref href="/api/auth/signin">
                    <button className="btn btn-primary d-block mb-3">Sign In</button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
