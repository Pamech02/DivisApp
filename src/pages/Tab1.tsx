import { IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab1.css';
import { useState } from 'react';


const Tab1: React.FC = () => {
  const [monto, setMonto] = useState<number>(0);
  const resultado = monto / 8;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 1</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">DivisApp 17005131</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div style={{padding:'20px'}}>

        <IonItem>
          <IonLabel position="stacked">Cantidad en quetzales:</IonLabel>
          <IonInput
            type="number"
            placeholder="Ingresa un valor"
            onIonChange={e => setMonto(Number(e.detail.value))}
          />
        </IonItem>

        <div style={{ marginTop: '20px', fontSize: '20px' }}>
          Resultado en dolares: <strong>{`$${isNaN(resultado) ? 0 : resultado.toFixed(2)}`}</strong>
        </div>

        <p style={{ marginTop: '10px', color: 'gray' }}>
          (1 dollar = 8 quetzales)
        </p>
        </div>
        
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
