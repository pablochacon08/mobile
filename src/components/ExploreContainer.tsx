import React, { useState } from 'react';
import { IonAlert, IonButton } from '@ionic/react';
import './ExploreContainer.css';

interface ContainerProps {
  name: string;
}

const ExploreContainer: React.FC<ContainerProps> = ({ name }) => {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <div className="container">
      <IonButton onClick={() => setShowAlert(true)}>{name}</IonButton>
      <IonAlert
        isOpen={showAlert}
        onDidDismiss={() => setShowAlert(false)}
        header="A Short Title Is Best"
        subHeader="A Sub Header Is Optional"
        message="A message should be a short, complete sentence."
        buttons={[{
          text: 'Action',
          role: 'cancel',
          handler: () => setShowAlert(false),
        }]}
      ></IonAlert>
    </div>
  );
};

export default ExploreContainer;
