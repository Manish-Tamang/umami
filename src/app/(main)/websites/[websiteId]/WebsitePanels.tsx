import { Grid, Row } from '@umami/react-zen';
import { useState } from 'react';
import { GridRow } from '@/components/common/GridRow';
import { Panel } from '@/components/common/Panel';
import { useMessages, useMobile } from '@/components/hooks';
import { MetricsTable } from '@/components/metrics/MetricsTable';
import { WeeklyTraffic } from '@/components/metrics/WeeklyTraffic';
import { WorldMap } from '@/components/metrics/WorldMap';
import styles from './WebsitePanels.module.css';

interface PanelTab {
  id: string;
  label: string;
}

function TabbedMetricsPanel({
  websiteId,
  tabs,
  metric,
}: {
  websiteId: string;
  tabs: PanelTab[];
  metric: string;
}) {
  const [selected, setSelected] = useState(tabs[0].id);

  const title = (
    <Row gap="3" alignItems="center" role="tablist">
      {tabs.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={id === selected}
          className={styles.tab}
          onClick={() => setSelected(id)}
        >
          {label}
        </button>
      ))}
    </Row>
  );

  return (
    <Panel paddingX={{ base: '2', md: '3' }} paddingY="4">
      <MetricsTable
        key={selected}
        websiteId={websiteId}
        type={selected}
        title={title}
        metric={metric}
        limit={10}
        showMore={true}
      />
    </Panel>
  );
}

export function WebsitePanels({ websiteId }: { websiteId: string }) {
  const { t, labels } = useMessages();
  const { isMobile } = useMobile();
  const metric = t(labels.visitors);

  return (
    <Grid gap="3">
      <GridRow layout="two">
        <TabbedMetricsPanel
          websiteId={websiteId}
          metric={metric}
          tabs={[
            { id: 'path', label: t(labels.pages) },
            { id: 'fullPath', label: t(labels.url) },
            { id: 'entry', label: t(labels.entry) },
            { id: 'exit', label: t(labels.exit) },
          ]}
        />
        <TabbedMetricsPanel
          websiteId={websiteId}
          metric={metric}
          tabs={[
            { id: 'referrer', label: t(labels.referrers) },
            { id: 'channel', label: t(labels.channels) },
          ]}
        />
      </GridRow>

      <GridRow layout="three">
        <TabbedMetricsPanel
          websiteId={websiteId}
          metric={metric}
          tabs={[
            { id: 'device', label: t(labels.devices) },
            { id: 'os', label: t(labels.os) },
          ]}
        />
        <TabbedMetricsPanel
          websiteId={websiteId}
          metric={metric}
          tabs={[{ id: 'browser', label: t(labels.browsers) }]}
        />
        <TabbedMetricsPanel
          websiteId={websiteId}
          metric={metric}
          tabs={[
            { id: 'country', label: t(labels.countries) },
            { id: 'region', label: t(labels.regions) },
            { id: 'city', label: t(labels.cities) },
          ]}
        />
      </GridRow>

      <GridRow layout="two-one">
        <Panel paddingX="0" paddingY="0" style={{ gridColumn: isMobile ? 'span 1' : 'span 2' }}>
          <WorldMap websiteId={websiteId} />
        </Panel>

        <Panel title={t(labels.traffic)}>
          <WeeklyTraffic websiteId={websiteId} />
        </Panel>
      </GridRow>
    </Grid>
  );
}
