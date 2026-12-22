import { InfrastructureContainersPageProps } from './interface'

export function withInfrastructureContainersPage(
  Component: React.FC<InfrastructureContainersPageProps>
) {
  function WithInfrastructureContainersPage({
    machineryData,
    contactFormInfo,
  }: InfrastructureContainersPageProps) {
    return (
      <Component
        machineryData={machineryData}
        contactFormInfo={contactFormInfo}
      />
    )
  }

  return WithInfrastructureContainersPage
}
