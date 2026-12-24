import { InfrastructureContainersPageProps } from './interface'

export function withInfrastructureContainersPage(
  Component: React.FC<InfrastructureContainersPageProps>
) {
  function WithInfrastructureContainersPage({
    machineryData,
    innovation,
    guidelines,
    contactFormInfo,
  }: InfrastructureContainersPageProps) {
    return (
      <Component
        machineryData={machineryData}
        innovation={innovation}
        guidelines={guidelines}
        contactFormInfo={contactFormInfo}
      />
    )
  }

  return WithInfrastructureContainersPage
}
