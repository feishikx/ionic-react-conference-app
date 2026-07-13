import React, { useState } from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRange,
  IonText,
  IonTitle,
  IonToggle,
  IonToolbar,
  useIonRouter,
} from '@ionic/react';
import './RouteDrawerDemo.scss';

const RouteDrawerDetail: React.FC = () => {
  const router = useIonRouter();
  const [title, setTitle] = useState('Nested route state');
  const [enabled, setEnabled] = useState(true);
  const [priority, setPriority] = useState(35);

  const goRoot = () => {
    router.push('/tabs/schedule', 'back');
  };

  return (
    <IonPage id="route-drawer-detail">
      <IonContent fullscreen>
        <aside className="route-drawer-panel" aria-label="Nested route drawer">
          <IonHeader className="ion-no-border">
            <IonToolbar>
              <IonButtons slot="start">
                <IonBackButton defaultHref="/tabs/schedule-drawer" />
              </IonButtons>
              <IonTitle>Nested Route</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonContent>
            <div className="route-drawer-summary">
              <div className="route-drawer-step">3</div>
              <div>
                <h2>第三层路由弹窗</h2>
                <IonText color="medium">
                  修改下面的值，返回第二层再进入，观察本地状态是否保留。
                </IonText>
              </div>
            </div>

            <IonList inset>
              <IonItem>
                <IonInput
                  label="Draft title"
                  labelPlacement="stacked"
                  value={title}
                  onIonInput={(e) => setTitle(e.detail.value || '')}
                />
              </IonItem>
              <IonItem>
                <IonToggle
                  checked={enabled}
                  onIonChange={(e) => setEnabled(e.detail.checked)}
                >
                  Keep nested option enabled
                </IonToggle>
              </IonItem>
              <IonItem>
                <IonRange
                  label="Nested priority"
                  labelPlacement="stacked"
                  value={priority}
                  onIonChange={(e) => setPriority(e.detail.value as number)}
                />
              </IonItem>
            </IonList>

            <div className="route-drawer-actions">
              <IonButton expand="block" routerLink="/tabs/schedule-drawer" routerDirection="back">
                Back to drawer
              </IonButton>
              <IonButton expand="block" fill="clear" onClick={goRoot}>
                Back to schedule
              </IonButton>
            </div>
          </IonContent>
        </aside>
      </IonContent>
    </IonPage>
  );
};

export default RouteDrawerDetail;
