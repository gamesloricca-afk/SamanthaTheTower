/**
 * Read-only summary for the dual-source GRE + TheTowerSDK staging pipeline.
 * It reports coverage and counts only; it does not infer semantic equivalence.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const readJson=relative=>JSON.parse(fs.readFileSync(path.join(ROOT,relative),'utf8'));
const countRecords=value=>Array.isArray(value)?value.length:Array.isArray(value?.records)?value.records.length:0;
const crosswalk=readJson('integration/gre-sdk-domain-crosswalk.json');
export function buildGreSdkIngestionReport(){
  const greIndex=readJson('staging/gre-import/gre-domain-export-index.json');
  const gre=readJson('staging/gre-import/gre-import-report.json');
  const sdkManifest=readJson('staging/sdk-import-manifest.json');
  const sdkNodes=readJson('staging/sdk-claims.json');
  const sdkAssertions=readJson('staging/sdk-assertions.json');
  const sdkEdges=readJson('staging/sdk-edges.json');
  const sdkContradictions=readJson('staging/sdk-contradictions.json');
  const sdkCatalogs=readJson('staging/sdk-domain-catalogs.json');
  const sdkPublicData=readJson('staging/sdk-public-data-exports.json');
  const sdkSourceIndex=readJson('staging/sdk-source-index.json');
  const mechanics=readJson('staging/sdk-mechanics-function-inventory.json');
  const sdkIntegrity=readJson('reports/sdk-staging-integrity-report.json');
  const sdkDrift=readJson('reports/sdk-import-drift-report.json');
  const sdkGraphValidation=readJson('reports/sdk-knowledge-graph-validation-report.json');
  const greDomains=crosswalk.domains.map(domain=>{
    const prefix=domain.greSource.split('/').slice(0,2).join('/')+'/';
    const sourceFilePresent=greIndex.domainExports.some(item=>item.path===domain.greSource);
    const relatedFiles=greIndex.domainExports.filter(item=>item.path.startsWith(prefix));
    return {
      domainId:domain.domainId,
      greSource:domain.greSource,
      greSourcePresent:sourceFilePresent,
      greRelatedFileCount:relatedFiles.length,
      sdkCandidates:domain.sdkCandidates,
      mappingStatus:domain.mappingStatus
    };
  });
  const report={
    format:'SAMANTHA_GKB_GRE_SDK_INGESTION_REPORT',
    formatVersion:1,
    generatedAt:new Date().toISOString(),
    sources:{
      gre:{
        repository:greIndex.source.repository,
        branch:greIndex.source.branch,
        commit:greIndex.source.commit,
        retrievedAt:greIndex.source.retrievedAt,
        evidenceCounts:greIndex.counts,
        stagingStatus:gre.status
      },
      sdk:{
        package:sdkManifest.sdk.package,
        version:sdkManifest.sdk.version,
        sourceRepository:sdkSourceIndex.source.repository,
        sourceCommit:sdkSourceIndex.source.commit,
        sourceFileCount:sdkSourceIndex.counts.sourceFileCount,
        retrievedAt:sdkManifest.retrieval.retrievedAt,
        applicableGameVersion:null,
        sdkGameVersion:sdkPublicData.source.sdkGameVersion,
        gameVersionStatus:'UNKNOWN_NOT_INFERRED_FROM_GRAPH_GENERATED_FOR',
        graphVersion:sdkManifest.graph.graphVersion??null,
        schemaVersion:sdkManifest.graph.schemaVersion??null,
        graphGeneratedFor:sdkManifest.graph.generatedFor??null,
        artifacts:sdkManifest.artifacts
      }
    },
    stagingCounts:{
      greClaims:gre.counts.claimsParsed,
      greSources:gre.counts.sourcesParsed,
      greConflicts:gre.counts.conflictsParsed,
      greRecords:gre.counts.recordsStaged,
      sdkGraphNodes:countRecords(sdkNodes),
      sdkAssertions:countRecords(sdkAssertions),
      sdkEdges:countRecords(sdkEdges),
      sdkContradictions:countRecords(sdkContradictions),
      sdkCatalogs:sdkCatalogs.catalogs.length,
      sdkCatalogRecords:sdkCatalogs.catalogs.reduce((sum,item)=>sum+item.recordCount,0),
      sdkPublicDataArrayExports:sdkPublicData.counts.arrayExportCount,
      sdkPublicDataRawRecords:sdkPublicData.counts.rawRecordCount,
      sdkSourceFiles:sdkSourceIndex.counts.sourceFileCount,
      sdkMechanicsSourceFiles:sdkSourceIndex.counts.mechanicsFileCount,
      sdkMechanicsFunctionExports:mechanics.functionExportCount
    },
    domainCrosswalk:{
      sourceDomainCount:greDomains.length,
      greDomainFiles:greIndex.counts.structuralDomainFiles,
      greAuditFiles:greIndex.counts.auditDocumentFiles,
      greEvidenceReports:greIndex.counts.evidenceReportFiles,
      rows:greDomains,
      semanticMatchesPerformed:false
    },
    validation:{
      sdkStagingIntegrityStatus:sdkIntegrity.status??sdkIntegrity.report?.status??'SEE_REPORT',
      sdkImportBaselineStatus:sdkDrift.status,
      greStagingStatus:gre.status,
      unresolvedGreSourceReferences:gre.unresolvedSourceReferences.length,
      unresolvedGreConflictReferences:gre.unresolvedConflictReferences.length,
      unresolvedGreClaimConflictReferences:gre.unresolvedClaimConflictReferences.length,
      greUnmappedDomainRecords:gre.unmappedDomainRecords.length,
      greDuplicateIds:gre.duplicateIds.length
    },
    publicationPolicy:{
      canonicalWrites:0,
      automaticApprovals:0,
      verificationPromotion:0,
      sdkGraphBulkImportAllowed:false,
      sdkGraphSchemaValidationStatus:sdkGraphValidation.schemaValidationStatus,
      sdkGraphOriginConflictCount:sdkGraphValidation.validation.originErrorCount,
      conflictResolution:0,
      status:'STAGING_ONLY_REQUIRES_HUMAN_REVIEW',
      nextStep:'Review source-specific records and candidate crosswalks; create explicit decisions and controlled previews before invoking the canonical publisher.'
    },
    limitations:[
      'The GRE domain crosswalk is a navigation candidate, not proof of semantic equivalence.',
      'The SDK package version is distinct from the SDK knowledge graph generatedFor marker and the applicable game version.',
      'SDK graph assertions, edges, contradictions, and catalog records remain source-attributed staging data.',
      'GRE metadata declarations are not implementation bodies or live-runtime proof.',
      'SDK mechanics may include empirical or community-derived implementations; assess origin, tests, and limitations per claim.',
      'The pinned SDK knowledge graph has an observed graph/schema origin mismatch; the exact conflict count is reported and origin values must remain unmapped until reviewed.',
      'SDK knowledge graph bulk import remains disabled even when the validator execution completes successfully.',
      'No cross-source winner, conflict resolution, canonical claim, or verification status is generated by this report.'
    ],
    artifactPaths:[
      'GKB/staging/gre-import/gre-staging.json',
      'GKB/staging/gre-import/gre-review-queue.json',
      'GKB/staging/gre-import/gre-import-report.json',
      'GKB/staging/gre-import/gre-domain-export-index.json',
      'GKB/staging/sdk-claims.json',
      'GKB/staging/sdk-assertions.json',
      'GKB/staging/sdk-edges.json',
      'GKB/staging/sdk-contradictions.json',
      'GKB/staging/sdk-domain-catalogs.json',
      'GKB/staging/sdk-public-data-exports.json',
      'GKB/staging/sdk-source-index.json',
      'GKB/staging/sdk-mechanics-function-inventory.json',
      'GKB/reports/sdk-staging-integrity-report.json',
      'GKB/reports/sdk-import-drift-report.json',
      'GKB/reports/sdk-knowledge-graph-validation-report.json'
    ]
  };
  return report;
}
async function main(){
  const report=buildGreSdkIngestionReport();
  const output=path.join(ROOT,'reports/gre-sdk-ingestion-report.json');
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({
    status:'STAGING_REPORT_READY',
    sourceCommits:{gre:report.sources.gre.commit,sdkVersion:report.sources.sdk.version},
    stagingCounts:report.stagingCounts,
    domainCount:report.domainCrosswalk.sourceDomainCount,
    canonicalWrites:0
  },null,2));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{await main();}catch(error){console.error(JSON.stringify({status:'FAILED',error:error.message},null,2));process.exitCode=1;}
}
