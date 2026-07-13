import React, { useState } from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCheckbox,
  IonContent,
  IonHeader,
  IonIcon,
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
import { close, funnelOutline, optionsOutline } from 'ionicons/icons';
import './RouteDrawerDemo.scss';

const RouteDrawerDemo: React.FC = () => {
  const router = useIonRouter();
  const [includeFavorites, setIncludeFavorites] = useState(true);
  const [onlyWorkshops, setOnlyWorkshops] = useState(false);
  const [density, setDensity] = useState(55);

  const dismiss = () => {
    if (router.canGoBack()) {
      router.goBack();
    } else {
      router.push('/tabs/schedule', 'back');
    }
  };

  return (
    <IonPage id="route-drawer-demo">
      <IonContent fullscreen>
        <aside className="route-drawer-panel" aria-label="Route drawer demo">
          <IonHeader className="ion-no-border">
            <IonToolbar>
              <IonButtons slot="start">
                <IonBackButton
                  defaultHref="/tabs/schedule"
                  icon={close}
                  text=""
                />
              </IonButtons>
              <IonTitle>Route Drawer</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonContent>
            <div className="route-drawer-summary">
              <IonIcon icon={funnelOutline} aria-hidden="true" />
              <div>
                <h2>路由弹窗</h2>
                <IonText color="medium">
                  这是一个被 Tab 内 IonRouterOutlet 管理的二级路由页。
                </IonText>
              </div>
            </div>

            <IonList lines="full" className="route-drawer-notes">
              <IonItem>
                <IonIcon icon={optionsOutline} slot="start" color="primary" />
                <IonLabel>
                  <h3>浏览器后退可关闭</h3>
                  <p>关闭时走 Ionic back 方向，而不是本地 state 隐藏。</p>
                </IonLabel>
              </IonItem>
            </IonList>

            <IonList inset>
              <IonItem>
                <IonToggle
                  checked={includeFavorites}
                  onIonChange={(e) => setIncludeFavorites(e.detail.checked)}
                >
                  Include favorites
                </IonToggle>
              </IonItem>
              <IonItem>
                <IonCheckbox
                  checked={onlyWorkshops}
                  onIonChange={(e) => setOnlyWorkshops(e.detail.checked)}
                >
                  Workshops only
                </IonCheckbox>
              </IonItem>
              <IonItem>
                <IonRange
                  label="Result density"
                  labelPlacement="stacked"
                  value={density}
                  onIonChange={(e) => setDensity(e.detail.value as number)}
                />
              </IonItem>
            </IonList>

            <div className="route-drawer-actions">
              <IonButton
                expand="block"
                routerLink="/tabs/schedule-drawer/detail"
                routerDirection="forward"
              >
                Open nested route drawer
              </IonButton>
              <IonButton expand="block" onClick={dismiss}>
                Apply and go back
              </IonButton>
            </div>
          </IonContent>
        </aside>
      </IonContent>
    </IonPage>
  );
};

export default RouteDrawerDemo;
